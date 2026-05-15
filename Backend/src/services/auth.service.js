import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import { User } from "../models/User.js";
import { AppError } from "../utils/errors.js";

const sanitizeUser = (userDoc) => {
  const user = userDoc.toObject ? userDoc.toObject() : userDoc;
  delete user.password;
  return user;
};

export const authService = {
  async register(payload) {
    const email = payload.email?.toLowerCase();
    const username = payload.username;

    const existingUser = await User.findOne({
      $or: [{ email }, { username }],
    }).lean();

    if (existingUser) {
      
      throw new AppError("Unable to register with provided credentials", 400);
    }

    const user = await User.create({
      username,
      email,
      password: payload.password,
    });

    return sanitizeUser(user);
  },

  async login(identifier, password) {
    const normalizedIdentifier = identifier?.toLowerCase();
    const user = await User.findOne({
      $or: [{ email: normalizedIdentifier }, { username: identifier }],
    }).select("username email password");

    if (!user) {
      throw new AppError("Invalid credentials", 401);
    }

    const passwordOk = await bcrypt.compare(password, user.password);
    if (!passwordOk) {
      throw new AppError("Invalid credentials", 401);
    }

    const jwtSecret = process.env.JWT_SECRET?.trim();
    const jwtExpiresIn = process.env.JWT_EXPIRES_IN || "15m";
    const jti = crypto.randomUUID();

    const token = jwt.sign({ userId: user._id.toString(), jti }, jwtSecret, {
      expiresIn: jwtExpiresIn,
      algorithm: "HS256",
    });

    return { user: sanitizeUser(user), token };
  },
};
