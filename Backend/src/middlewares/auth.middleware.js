import jwt from "jsonwebtoken";
import { AppError } from "../utils/errors.js";
import { redisClient } from "../config/redis.js";

export const authenticate = async (req, res, next) => {
  const authHeader = req.headers.authorization;
  if (!authHeader?.startsWith("Bearer ")) {
    return next(new AppError("Unauthorized: No token provided", 401));
  }

  const token = authHeader.split(" ")[1];

  let decoded;
  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET?.trim(), {
      algorithms: ["HS256"],
    });
  } catch {
    return next(new AppError("Unauthorized: Invalid or expired token", 401));
  }

  const jti = decoded?.jti;
  if (jti) {
    try {
      const isBlocked = await redisClient.get(`jwt:blocklist:${jti}`);
      if (isBlocked) {
        return next(new AppError("Unauthorized: Token revoked", 401));
      }
    } catch {
      
      return next(new AppError("Unauthorized: Auth backend unavailable", 503));
    }
  }

  req.user = {
    id: decoded.userId,
    jti: decoded?.jti,
    exp: decoded?.exp,
  };
  next();
};
