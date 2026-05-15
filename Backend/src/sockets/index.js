import { handlePollEvents } from './poll.gateway.js';
import logger from '../utils/logger.js';


export const registerSocketHandlers = (io) => {
  io.on('connection', (socket) => {
    logger.info({ socketId: socket.id }, 'New socket connection established');

    
    handlePollEvents(io, socket);

    socket.on('disconnect', (reason) => {
      logger.info({ socketId: socket.id, reason }, 'Socket disconnected');
    });

    
    socket.on('error', (err) => {
      logger.error({ err, socketId: socket.id }, 'Socket error occurred');
    });
  });
};