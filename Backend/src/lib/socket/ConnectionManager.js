import { Server } from "socket.io";
import { createAdapter } from "@socket.io/redis-adapter";
import { redisClient, subClient } from "../../config/redis.js";
import { registerSocketHandlers } from "../../sockets/index.js";
import logger from "../../utils/logger.js";
import jwt from "jsonwebtoken";


export class ConnectionManager {
  constructor(httpServer) {
    const corsOrigins = (process.env.CLIENT_URL || "")
      .split(",")
      .map((s) => s.trim())
      .filter(Boolean);

    this.io = new Server(httpServer, {
      cors: {
        origin: corsOrigins.length ? corsOrigins : false,
        methods: ["GET", "POST"],
        credentials: false,
      },
      
      pingTimeout: 30000, 
      pingInterval: 10000, 
      
      maxHttpBufferSize: 1e6, 
    });
  }

  
  async init() {
    try {
      
      this.io.adapter(createAdapter(redisClient, subClient));
      logger.info("Socket.io Redis Adapter integrated for multi-node scaling");

      
      this.io.use((socket, next) => {
        const token =
          socket.handshake.auth?.token ||
          (typeof socket.handshake.headers?.authorization === "string"
            ? socket.handshake.headers.authorization.split(" ")[1]
            : null);

        if (!token) {
          socket.user = null;
          return next();
        }

        try {
          const decoded = jwt.verify(token, process.env.JWT_SECRET?.trim(), {
            algorithms: ["HS256"],
          });
          socket.user = { id: decoded.userId };
          next();
        } catch {
          socket.user = null;
          next();
        }
      });

      
      registerSocketHandlers(this.io);

      logger.info("ConnectionManager: Real-time mesh initialized");
    } catch (err) {
      logger.fatal({ err }, "Failed to initialize ConnectionManager");
      throw err;
    }
  }
}
