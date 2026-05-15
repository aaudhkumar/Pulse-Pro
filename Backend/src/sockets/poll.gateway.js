import logger from "../utils/logger.js";
import { Poll } from "../models/Poll.js";


export const handlePollEvents = (io, socket) => {
  
  socket.on("JOIN_POLL_ANALYTICS", (pollId) => {
    if (typeof pollId !== "string" || !/^[0-9a-fA-F]{24}$/.test(pollId)) return;

    
    const userId = socket.user?.id;
    if (!userId) return;

    Poll.findOne({ _id: pollId, creatorId: userId })
      .select("_id")
      .lean()
      .then((poll) => {
        if (!poll) return;
        socket.join(`poll_analytics:${pollId}`);
        logger.info({ socketId: socket.id }, "User joined poll analytics room");
      })
      .catch(() => {
        
      });
  });

  
  socket.on("LEAVE_POLL_ANALYTICS", (pollId) => {
    if (typeof pollId !== "string" || !/^[0-9a-fA-F]{24}$/.test(pollId)) return;
    socket.leave(`poll_analytics:${pollId}`);
  });
};


export const broadcastStatsUpdate = (io, pollId, newStats) => {
  
  io.to(`poll_analytics:${pollId}`).emit("STATS_UPDATED", newStats);
};
