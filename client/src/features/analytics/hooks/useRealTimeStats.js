import { useEffect, useState, useRef, useMemo } from "react";
import { z } from "zod";
import { useSocket } from "../../../hooks/useSocket";
import { logger } from "../../../lib/logger.js";
import { fetchInitialStats } from "../services/stats.api";

const sameQuestionId = (a, b) => {
  const ka = String(a?.id ?? a?._id ?? "");
  const kb = String(b?.id ?? b?._id ?? "");
  return ka !== "" && ka === kb;
};

const statsUpdatedSchema = z
  .object({
    totalVotes: z.number().int().min(0).max(10_000_000).optional(),
    totalResponses: z.number().int().min(0).max(10_000_000).optional(),
    questions: z
      .array(
        z
          .object({
            id: z.string().min(1).max(128).optional(),
            _id: z.string().min(1).max(128).optional(),
            questionId: z.string().min(1).max(128).optional(),
            options: z.array(
              z
                .object({
                  id: z.string().min(1).max(128).optional(),
                  _id: z.string().min(1).max(128).optional(),
                  optionId: z.string().min(1).max(128).optional(),
                  count: z.number().int().min(0).max(10_000_000),
                })
                .passthrough()
                .superRefine((o, ctx) => {
                  if (!o?.id && !o?._id && !o?.optionId) {
                    ctx.addIssue({
                      code: z.ZodIssueCode.custom,
                      message: "option id required",
                    });
                  }
                }),
            ),
          })
          .superRefine((q, ctx) => {
            if (!q.id && !q._id && !q?.questionId) {
              ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: "question id required",
              });
            }
          }),
      )
      .optional(),
  })
  .passthrough();

const createThrottle = (fn, wait) => {
  let lastCall = 0;
  let timeoutId = null;
  let lastArgs = null;

  const throttled = (...args) => {
    const now = Date.now();
    const remaining = wait - (now - lastCall);
    lastArgs = args;

    if (remaining <= 0) {
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
      lastCall = now;
      fn(...args);
      return;
    }

    if (!timeoutId) {
      timeoutId = setTimeout(() => {
        lastCall = Date.now();
        timeoutId = null;
        if (lastArgs) {
          fn(...lastArgs);
          lastArgs = null;
        }
      }, remaining);
    }
  };

  throttled.cancel = () => {
    if (timeoutId) {
      clearTimeout(timeoutId);
      timeoutId = null;
    }
    lastArgs = null;
  };

  return throttled;
};

export const useRealTimeStats = (pollId, initialData) => {
  const [stats, setStats] = useState(initialData);
  const { socket } = useSocket();

  const statsBuffer = useRef(initialData);
  const refreshInFlight = useRef(false);

  
  useEffect(() => {
    if (initialData && !statsBuffer.current) {
      statsBuffer.current = initialData;
      setStats(initialData);
    }
  }, [initialData]);

  const flushToState = useMemo(
    () =>
      createThrottle((data) => {
        setStats({ ...data }); 
      }, 500),
    [],
  );

  useEffect(() => {
    if (!socket || !pollId) return;

    
    
    socket.emit("JOIN_POLL_ANALYTICS", pollId);

    const refreshStats = async () => {
      if (refreshInFlight.current) return;
      refreshInFlight.current = true;
      try {
        const data = await fetchInitialStats(pollId, true);
        statsBuffer.current = data;
        flushToState(data);
      } catch (err) {
        logger.warn("[WS] Refresh failed", err);
      } finally {
        refreshInFlight.current = false;
      }
    };

    
    socket.on("STATS_UPDATED", (rawPayload) => {
      if (rawPayload?.update === true) {
        refreshStats();
        return;
      }

      if (!statsBuffer.current?.questions?.length) {
        return;
      }

      const parsed = statsUpdatedSchema.safeParse(rawPayload);
      if (!parsed.success) {
        logger.warn("[WS] STATS_UPDATED payload rejected");
        return;
      }
      const payload = parsed.data;

      if (!payload?.questions?.length) {
        return;
      }

      const totalVotes =
        payload.totalVotes ??
        payload.totalResponses ??
        statsBuffer.current?.totalVotes;

      statsBuffer.current = {
        ...statsBuffer.current,
        totalVotes,
        questions: statsBuffer.current.questions.map((q) => {
          const updatedQ = payload.questions.find((pq) =>
            sameQuestionId(pq, q),
          );
          return updatedQ ? { ...q, options: updatedQ.options } : q;
        }),
      };

      flushToState(statsBuffer.current);
    });

    
    return () => {
      socket.emit("LEAVE_POLL_ANALYTICS", pollId);
      socket.off("STATS_UPDATED");
      flushToState.cancel(); 
    };
  }, [socket, pollId, flushToState]);

  return stats;
};