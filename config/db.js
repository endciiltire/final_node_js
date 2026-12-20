
import mongoose from 'mongoose';

let localDB;
let onlineDB;

export const connectDB = async () => {
  // Check environment variables
  if (!process.env.MONGODB_URI) {
    throw new Error('MONGODB_URI is missing');
  }

  if (!process.env.MONGO_URI_PRO) {
    throw new Error('MONGO_URI_PRO is missing');
  }

  try {
    // Local MongoDB connection
    localDB = await mongoose
      .createConnection(process.env.MONGODB_URI)
      .asPromise();

    console.log(
      `Local MongoDB connected: ${localDB.host}`
    );

    // Online MongoDB Atlas connection
    onlineDB = await mongoose
      .createConnection(process.env.MONGO_URI_PRO)
      .asPromise();

    console.log(
      `Online MongoDB connected: ${onlineDB.host}`
    );

  } catch (error) {
    console.error('Database connection failed:', error.message);
    throw error;
  }
};

export { localDB, onlineDB };
