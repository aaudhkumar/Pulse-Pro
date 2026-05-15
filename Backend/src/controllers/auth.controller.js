import { authService } from "../services/auth.service.js";
import { asyncHandler } from "../utils/asyncHandler.js"; 
import { redisClient } from "../config/redis.js";
import { AppError } from "../utils/errors.js";


export const register = asyncHandler(async (req, res) => {
  
  const user = await authService.register(req.body);

  res.status(201).json({
    status: "success",
    message: "User registered successfully",
    data: { user },
  });
});


export const login = asyncHandler(async (req, res) => {
  const { identifier, password } = req.body;

  
  const { user, token } = await authService.login(identifier, password);

  
  res.status(200).json({
    status: "success",
    token,
    data: { user },
  });
});


export const logout = asyncHandler(async (req, res) => {
  const jti = req.user?.jti;
  const exp = req.user?.exp;
  if (!jti || !exp) {
    throw new AppError("Cannot revoke token", 400);
  }

  const now = Math.floor(Date.now() / 1000);
  const ttlSeconds = Math.max(exp - now, 1);
  await redisClient.set(`jwt:blocklist:${jti}`, "1", { EX: ttlSeconds });

  res.status(200).json({ status: "success" });
});
