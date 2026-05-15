



import mongoose from 'mongoose';

const dbConfig = {
    
    maxPoolSize: 100, 
    
    serverSelectionTimeoutMS: 5000, 
    
    socketTimeoutMS: 45000, 
    
    autoIndex: process.env.NODE_ENV !== 'production', 
};

export const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI, dbConfig);
        
        console.info(`[MongoDB] Connected: ${conn.connection.host}`);

        
        mongoose.connection.on('error', (err) => {
            console.error('[MongoDB] Runtime Error:', err);
        });

        mongoose.connection.on('disconnected', () => {
            console.warn('[MongoDB] Disconnected. Attempting to reconnect...');
        });

    } catch (error) {
        console.error(`[MongoDB] Critical Connection Failure: ${error.message}`);
        process.exit(1);
    }
};