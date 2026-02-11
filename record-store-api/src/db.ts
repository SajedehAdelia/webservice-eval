import mongoose from 'mongoose';

export const connectDB = async () => {
    try {
        const dbUrl = process.env.DB_URL;
        if (!dbUrl) {
            throw new Error('DB_URL is not defined in environment variables');
        }
        await mongoose.connect(dbUrl);
        console.log('MongoDB connected successfully');
    } catch (err) {
        console.error('MongoDB connection error:', err);
        process.exit(1);
    }
};
