import "dotenv/config";
import { createServer } from "http";
import { connectDB } from "./config/database.js";
import { initRedis } from "./config/redis.js";
import { ConnectionManager } from "./lib/socket/ConnectionManager.js";
import { BroadcastEngine } from "./services/BroadcastEngine.js";
import logger from "./utils/logger.js"; 

const validateEnv = () => {
  const required = [
    "MONGO_URI",
    "JWT_SECRET",
    "REDIS_URL",
    "NODE_ENV",
    "CLIENT_URL",
  ];
  for (const key of required) {
    if (!process.env[key] || !String(process.env[key]).trim()) {
      throw new Error(`Missing env: ${key}`);
    }
  }

  const nodeEnv = process.env.NODE_ENV;
  if (!["development", "production", "test"].includes(nodeEnv)) {
    throw new Error(`Invalid NODE_ENV: ${nodeEnv}`);
  }

  const jwtSecret = process.env.JWT_SECRET;
  if (jwtSecret !== jwtSecret.trim()) {
    throw new Error("JWT_SECRET has leading/trailing whitespace");
  }

  if (nodeEnv === "production") {
    const origins = String(process.env.CLIENT_URL)
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);
    if (!origins.length)
      throw new Error("CLIENT_URL must be set in production");
    for (const origin of origins) {
      if (origin === "*") throw new Error("CLIENT_URL must not be wildcard");
      if (!origin.startsWith("https://")) {
        throw new Error("CLIENT_URL must be HTTPS in production");
      }
    }
  }
};

const startServer = async () => {
  try {
    validateEnv();
    await connectDB();
    const { redisClient } = await initRedis();

    const { default: app } = await import("./app.js");

    const httpServer = createServer(app);

    const connectionManager = new ConnectionManager(httpServer);
    await connectionManager.init();

    const broadcastEngine = new BroadcastEngine();
    broadcastEngine.init(connectionManager.io);

    app.set("broadcastEngine", broadcastEngine);

    const PORT = process.env.PORT || 8080;
    const server = httpServer.listen(PORT, () => {
      logger.info(`[Pulse Pro] Production-ready on port ${PORT}`);
    });

    process.on("SIGTERM", () => {
      logger.info("SIGTERM received. Cleaning up...");
      server.close(async () => {
        await redisClient.quit();
        logger.info("Infrastructure connections drained. Exit 0.");
        process.exit(0);
      });
    });
  } catch (err) {
    logger.fatal({ err }, "Critical Failure during Bootstrap");
    process.exit(1); 
  }
};

startServer();
