import { Router } from "express";
import passport from "passport";
import jwt from "jsonwebtoken";
import crypto from "crypto";
import logger from "../utils/logger.js";

const router = Router();

const isGoogleConfigured = () =>
  !!(process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET);


router.get("/google", (req, res, next) => {
  if (!isGoogleConfigured()) {
    return res.status(503).json({
      status: "error",
      message: "Google OAuth is not configured on this server",
    });
  }
  passport.authenticate("google", { scope: ["profile", "email"], session: false })(req, res, next);
});


router.get(
  "/google/callback",
  (req, res, next) => {
    if (!isGoogleConfigured()) {
      return res.redirect(`${process.env.CLIENT_URL}/login?error=oauth_disabled`);
    }
    passport.authenticate("google", { session: false, failureRedirect: `${process.env.CLIENT_URL}/login?error=google_auth_failed` })(req, res, next);
  },
  (req, res) => {
    try {
      const user = req.user;
      if (!user) {
        return res.redirect(`${process.env.CLIENT_URL}/login?error=no_user`);
      }

      const jwtSecret = process.env.JWT_SECRET?.trim();
      const jwtExpiresIn = process.env.JWT_EXPIRES_IN || "15m";
      const jti = crypto.randomUUID();

      const token = jwt.sign(
        { userId: user._id.toString(), jti },
        jwtSecret,
        { expiresIn: jwtExpiresIn, algorithm: "HS256" },
      );

      const safeUser = {
        _id: user._id,
        username: user.username,
        email: user.email,
        avatar: user.avatar,
        authProvider: user.authProvider,
      };

      
      const params = new URLSearchParams({
        token,
        user: JSON.stringify(safeUser),
      });

      logger.info({ userId: user._id }, "[Google OAuth] Login successful");
      return res.redirect(`${process.env.CLIENT_URL}/auth/callback?${params.toString()}`);
    } catch (err) {
      logger.error({ err }, "[Google OAuth] Callback error");
      return res.redirect(`${process.env.CLIENT_URL}/login?error=server_error`);
    }
  },
);

export default router;
