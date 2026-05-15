import { redisClient } from '../config/redis.js';
import { Poll } from '../models/Poll.js';
import { AppError } from '../utils/errors.js';


export const analyticsService = {
  
  async getRealTimeStats(pollId) {
    
    
    const poll = await Poll.findById(pollId).select('questions title').lean();
    if (!poll) throw new AppError('Poll not found', 404);

    const stats = {
      pollId,
      title: poll.title,
      totalResponses: 0,
      questions: []
    };

    
    const total = await redisClient.get(`poll:total:${pollId}`);
    stats.totalResponses = parseInt(total || '0', 10);

    
    for (const question of poll.questions) {
      
      const counts = await redisClient.hGetAll(`poll:stats:${pollId}:${question._id}`);
      
      stats.questions.push({
        questionId: question._id,
        text: question.text,
        results: question.options.map(opt => ({
          optionId: opt.uid,
          text: opt.text,
          count: parseInt(counts[opt.uid] || '0', 10)
        }))
      });
    }

    return stats;
  },

  
  async getSyncFromDB(pollId) {
    
    
  }
};