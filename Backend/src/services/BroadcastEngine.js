import logger from '../utils/logger.js';


export class BroadcastEngine {
  constructor() {
    this.io = null;
  }

  
  init(io) {
    this.io = io;
    logger.info('Broadcast Engine initialized with Socket.io instance');
  }

  
  async notifyPollUpdate(pollId, payload) {
    if (!this.io) {
      logger.error({ pollId }, 'Broadcast Engine called before initialization');
      return;
    }

    try {
      
      
      this.io.to(`poll_analytics:${pollId}`).emit('STATS_UPDATED', {
        pollId,
        ...payload,
        timestamp: new Date().toISOString()
      });

      logger.debug({ pollId }, 'Broadcast emitted to analytics room');
    } catch (err) {
      logger.error({ err, pollId }, 'Failed to broadcast poll update');
    }
  }
}

