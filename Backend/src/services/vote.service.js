import { Poll } from "../models/Poll.js";
import { Response } from "../models/Response.js";
import { redisClient } from "../config/redis.js";
import { AppError } from "../utils/errors.js";
import { hashData } from "../utils/helpers.js";
import logger from "../utils/logger.js";
import { z } from "zod";

const pollMetaSchema = z
  .object({
    _id: z.any().optional(),
    settings: z
      .object({
        expiresAt: z.union([z.string(), z.date()]),
        requireAuth: z.boolean().optional(),
      })
      .passthrough(),
    questions: z
      .array(
        z
          .object({
            _id: z.any(),
            options: z.array(
              z
                .object({
                  uid: z.string().optional(),
                  _id: z.any().optional(),
                })
                .passthrough(),
            ),
          })
          .passthrough(),
      )
      .min(1),
  })
  .passthrough();

const ATOMIC_VOTE_LUA = `
-- KEYS[1] voterSetKey
-- KEYS[2] totalKey
-- KEYS[3..n] stats keys per answer
-- ARGV[1] voterHash
-- ARGV[2] expireAtEpochSeconds
-- ARGV[3..] optionId per answer (aligned with KEYS[3..])

local added = redis.call('SADD', KEYS[1], ARGV[1])
if added == 0 then
  return 0
end

for i = 3, #KEYS do
  local opt = ARGV[i]
  redis.call('HINCRBY', KEYS[i], opt, 1)
end

redis.call('INCR', KEYS[2])

local exp = tonumber(ARGV[2])
if exp and exp > 0 then
  for i = 1, #KEYS do
    redis.call('EXPIREAT', KEYS[i], exp)
  end
end

return 1
`;

export const voteService = {
  
  async submitVote(
    pollId,
    answers,
    ipAddress,
    userId = null,
    broadcastEngine = null,
  ) {
    
    const cacheKey = `poll:meta:${pollId}`;
    let poll = await redisClient.get(cacheKey);
    let resolvedPollId = pollId;

    if (poll) {
      try {
        const parsed = JSON.parse(poll);
        const validated = pollMetaSchema.safeParse(parsed);
        poll = validated.success ? validated.data : null;
      } catch {
        poll = null;
      }
    } else {
      const looksLikeObjectId = /^[0-9a-fA-F]{24}$/.test(pollId);
      if (looksLikeObjectId) {
        poll = await Poll.findById(pollId).select("settings questions").lean();
      }
      if (!poll) {
        poll = await Poll.findOne({ slug: pollId })
          .select("settings questions")
          .lean();
      }
      if (!poll) throw new AppError("Poll not found", 404);
      resolvedPollId = String(poll._id);
      await redisClient.set(
        `poll:meta:${resolvedPollId}`,
        JSON.stringify(poll),
        {
          EX: 3600,
        },
      );
    }

    
    if (!poll) throw new AppError("Poll not found", 404);

    if (poll?._id) {
      resolvedPollId = String(poll._id);
    }

    
    const expiresAt = poll.settings?.expiresAt;

    if (!expiresAt) {
      
      throw new AppError(
        " This poll is misconfigured (missing expiry date)",
        500,
      );
    }

    if (new Date() > new Date(expiresAt)) {
      throw new AppError("This poll has expired", 400);
    }

    if (poll.settings?.requireAuth && !userId) {
      throw new AppError("Authentication required to vote", 401);
    }

    if (!Array.isArray(answers) || answers.length === 0) {
      throw new AppError("You must answer at least one question", 400);
    }

    
    if (answers.length > (poll.questions?.length || 0)) {
      throw new AppError("Too many answers submitted", 400);
    }

    const seenQuestionIds = new Set();
    for (const ans of answers) {
      const qid = String(ans?.questionId || "");
      if (!qid) throw new AppError("Invalid questionId", 400);
      if (seenQuestionIds.has(qid)) {
        throw new AppError("Duplicate answers for the same question", 400);
      }
      seenQuestionIds.add(qid);
    }

    const normalizedAnswers = answers.map((ans) => {
      const question = poll.questions?.find(
        (q) => String(q._id) === String(ans.questionId),
      );

      if (!question) {
        throw new AppError("Invalid questionId", 400);
      }

      const option = question.options?.find(
        (opt) =>
          String(opt.uid) === String(ans.optionId) ||
          String(opt._id) === String(ans.optionId),
      );

      if (!option) {
        throw new AppError("Invalid optionId", 400);
      }

      return {
        questionId: question._id,
        optionId: option.uid,
      };
    });

    
    const voterIdentifier = userId || ipAddress;
    if (!voterIdentifier) {
      throw new AppError("Unable to identify voter", 400);
    }
    const voterHash = hashData(voterIdentifier);
    const voterSetKey = `poll:${resolvedPollId}:voters`;

    
    const expiresEpochSec = Math.floor(new Date(expiresAt).getTime() / 1000);
    const expireAtEpochSec = expiresEpochSec + 7 * 24 * 60 * 60; 

    
    const statsKeys = normalizedAnswers.map(
      (ans) => `poll:stats:${resolvedPollId}:${ans.questionId}`,
    );
    const keys = [voterSetKey, `poll:total:${resolvedPollId}`, ...statsKeys];
    const args = [
      voterHash,
      String(expireAtEpochSec),
      ...normalizedAnswers.map((a) => a.optionId),
    ];

    const voteAccepted = await redisClient.eval(ATOMIC_VOTE_LUA, {
      keys,
      arguments: args,
    });

    if (voteAccepted !== 1) {
      throw new AppError("You have already voted on this poll", 403);
    }

    
    
    const persistOnce = async () => {
      const incUpdate = { totalResponses: 1 };
      const arrayFilters = [];

      normalizedAnswers.forEach((ans, index) => {
        const qId = `q${index}`;
        const oId = `o${index}`;

        incUpdate[`questions.$[${qId}].options.$[${oId}].count`] = 1;
        arrayFilters.push(
          { [`${qId}._id`]: ans.questionId },
          { [`${oId}.uid`]: ans.optionId },
        );
      });

      await Promise.all([
        Response.create({
          pollId: resolvedPollId,
          userId,
          answers: normalizedAnswers,
          ipHash: userId ? undefined : voterHash,
        }),
        Poll.updateOne(
          { _id: resolvedPollId },
          { $inc: incUpdate },
          { arrayFilters },
        ),
      ]);
    };

    const persistWithRetry = async () => {
      let lastErr;
      const delays = [50, 200, 800];
      for (let attempt = 0; attempt < delays.length + 1; attempt++) {
        try {
          await persistOnce();
          return;
        } catch (err) {
          lastErr = err;
          if (attempt < delays.length) {
            await new Promise((r) => setTimeout(r, delays[attempt]));
          }
        }
      }
      throw lastErr;
    };

    try {
      await persistWithRetry();
    } catch (err) {
      
      const rollback = redisClient.multi();
      normalizedAnswers.forEach((ans) => {
        rollback.hIncrBy(
          `poll:stats:${resolvedPollId}:${ans.questionId}`,
          ans.optionId,
          -1,
        );
      });
      rollback.decr(`poll:total:${resolvedPollId}`);
      rollback.sRem(voterSetKey, voterHash);
      await rollback.exec();

      logger.error({
        msg: "Vote persistence failed; rolled back Redis",
        err: err?.message,
        pollId: resolvedPollId,
      });
      throw new AppError("Vote could not be recorded. Please retry.", 503);
    }

    
    if (broadcastEngine?.notifyPollUpdate) {
      broadcastEngine.notifyPollUpdate(resolvedPollId, { update: true });
    }

    return { status: "success", message: "Vote recorded successfully" };
  },
};
