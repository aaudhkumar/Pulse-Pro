import express from "express";
import helmet from "helmet";
import cors from "cors";
import passport from "passport";
import routes from "./routes/index.js";
import googleRoutes from "./routes/google.routes.js";
import { globalErrorHandler } from "./middlewares/error.middleware.js";
import { initPassport } from "./config/passport.js";

const app = express();

if (process.env.TRUST_PROXY_HOPS) {
  const hops = Number.parseInt(process.env.TRUST_PROXY_HOPS, 10);
  if (Number.isFinite(hops) && hops > 0) {
    app.set("trust proxy", hops);
  }
}

const nodeEnv = process.env.NODE_ENV;
const isProd = nodeEnv === "production";
app.use(
  helmet({
    contentSecurityPolicy: isProd
      ? {
          directives: {
            defaultSrc: ["'none'"],
            frameAncestors: ["'none'"],
          },
        }
      : false,
    hsts: isProd
      ? { maxAge: 31536000, includeSubDomains: true, preload: true }
      : false,
    referrerPolicy: { policy: "no-referrer" },
    permissionsPolicy: {
      policy: {
        geolocation: [],
        camera: [],
        microphone: [],
      },
    },
  }),
);

const corsOrigins = (process.env.CLIENT_URL || "")
  .split(",")
  .map((s) => s.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: corsOrigins.length ? corsOrigins : false,
    credentials: true, 
  }),
);
app.use(express.json({ limit: "10kb" }));

initPassport();
app.use(passport.initialize());

app.use((req, res, next) => {
  req.broadcastEngine = app.get("broadcastEngine");
  next();
});

app.use("/auth", googleRoutes);

app.use("/api/v1", routes);

app.use(globalErrorHandler);

export default app;