

import pino from 'pino';

const logger = pino({
  level: process.env.LOG_LEVEL || 'info',
  redact: {
    paths: ['req.body.password', 'req.headers.authorization', 'body.answers[*].ipHash'],
    placeholder: '[REDACTED]'
  },
  
  base: {
    env: process.env.NODE_ENV,
    service: 'poll-service'
  },
  
  timestamp: pino.stdTimeFunctions.isoTime,
});

export default logger;