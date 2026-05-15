import passport from "passport";
import { Strategy as GoogleStrategy } from "passport-google-oauth20";
import { User } from "../models/User.js";
import logger from "../utils/logger.js";

export const initPassport = () => {
  const clientID = process.env.GOOGLE_CLIENT_ID;
  const clientSecret = process.env.GOOGLE_CLIENT_SECRET;
  const callbackURL = process.env.GOOGLE_CALLBACK_URL || "http://localhost:8080/auth/google/callback";

  if (!clientID || !clientSecret) {
    logger.warn("[Passport] Google OAuth credentials not configured — Google login disabled");
    return;
  }

  passport.use(
    new GoogleStrategy(
      { clientID, clientSecret, callbackURL },
      async (_accessToken, _refreshToken, profile, done) => {
        try {
          const email = profile.emails?.[0]?.value?.toLowerCase();
          const googleId = profile.id;
          const displayName = profile.displayName?.replace(/\s+/g, "_") || `user_${googleId.slice(0, 6)}`;
          const avatar = profile.photos?.[0]?.value;

          
          let user = await User.findOne({ googleId });

          if (user) {
            return done(null, user);
          }

          
          if (email) {
            user = await User.findOne({ email });
            if (user) {
              user.googleId = googleId;
              user.authProvider = "google";
              if (avatar && !user.avatar) user.avatar = avatar;
              await user.save();
              return done(null, user);
            }
          }

          
          const baseUsername = (displayName || `user_${googleId.slice(0, 8)}`)
            .toLowerCase()
            .replace(/[^a-z0-9_]/g, "_")
            .slice(0, 18);

          let username = baseUsername;
          let suffix = 1;
          while (await User.findOne({ username })) {
            username = `${baseUsername}_${suffix++}`;
          }

          user = await User.create({
            username,
            email: email || `${googleId}@google.oauth`,
            googleId,
            avatar,
            authProvider: "google",
            
          });

          return done(null, user);
        } catch (err) {
          logger.error({ err }, "[Passport] Google strategy error");
          return done(err, null);
        }
      },
    ),
  );

  logger.info("[Passport] Google OAuth strategy initialized");
};
