import mongoose from 'mongoose';
import { env } from '../config/env.js';

export async function connectDB() {
  try {
    await mongoose.connect(env.MONGODB_URI, {
      autoIndex: env.NODE_ENV !== 'production'
    });

    console.log('MongoDB connected');
  } catch (err) {
  console.error('MongoDB connection failed:', err.message);
  process.exit(1);
}
}
