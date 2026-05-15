import rateLimit from "express-rate-limit";
import RedisStore from "rate-limit-redis";
import { redisClient } from "../config/redis.js";


export const createLimiter = (maxRequests, windowMinutes) => {
  return rateLimit({
    
    store: new RedisStore({
      sendCommand: (...args) => redisClient.sendCommand(args),
    }),
    windowMs: windowMinutes * 60 * 1000,
    max: maxRequests,
    standardHeaders: true, 
    legacyHeaders: false,
    message: {
      status: "error",
      message: "Too many requests, please try again later.",
    },
  });
};
