import { Poll } from "../models/Poll.js";
import { AppError } from "../utils/errors.js";
import { generateSlug } from "../utils/helpers.js";
import { redisClient } from "../config/redis.js";


export const pollService = {
  
  async create(pollData, creatorId) {
    const slug = generateSlug(); 

    
    const safePollData = {
      title: pollData.title,
      description: pollData.description,
      questions: pollData.questions,
      settings: pollData.settings,
    };

    const poll = await Poll.create({
      ...safePollData,
      creatorId,
      slug,
    });

    
    
    await redisClient.set(
      `poll:meta:${poll._id}`,
      JSON.stringify({
        _id: poll._id,
        settings: poll.settings,
        questions: poll.questions,
      }),
      { EX: 3600 },
    );

    return poll;
  },

  
  async getBySlug(slug) {
    
    const poll = await Poll.findOne({ slug }).lean();

    if (!poll) throw new AppError("Poll not found", 404);

    
    if (new Date() > poll.settings.expiresAt) {
      throw new AppError("This poll has ended", 410);
    }

    return poll;
  },

  
  async publish(pollId, creatorId) {
    const poll = await Poll.findOneAndUpdate(
      { _id: pollId, creatorId },
      { "settings.isPublished": true },
      { new: true },
    );

    if (!poll) throw new AppError("Unauthorized or poll not found", 403);

    return poll;
  },
};
