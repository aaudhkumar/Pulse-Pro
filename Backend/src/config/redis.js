


import { createClient } from 'redis';



const redisConfig = {
    url: process.env.REDIS_URL || 'redis://localhost:6379',
    socket: {
        reconnectStrategy: (retries) => {
            if (retries > 10) {
                console.error('[Redis] Max reconnection attempts reached. Critical failure.');
                return new Error('Redis connection lost');
            }
            
            return Math.min(retries * 50, 2000);
        },
        keepAlive: 30000, 
    }
};

const redisClient = createClient(redisConfig);
const subClient = redisClient.duplicate(); 


const attachLoggers = (client, name) => {
    client.on('connect', () => console.info(`[Redis] ${name} Connected`));
    client.on('error', (err) => console.error(`[Redis] ${name} Error:`, err));
    client.on('reconnecting', () => console.warn(`[Redis] ${name} Attempting Reconnection...`));
};

attachLoggers(redisClient, 'Primary');
attachLoggers(subClient, 'Subscriber');

export const initRedis = async () => {
    try {
        await Promise.all([
            redisClient.connect(),
            subClient.connect()
        ]);
        
        return { redisClient, subClient };
    } catch (error) {
        console.error('[Redis] Failed to initialize clients:', error);
        process.exit(1); 
    }
};

export { redisClient, subClient };
