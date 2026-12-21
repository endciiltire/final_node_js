
import mongoose from 'mongoose';

let localDB;
let onlineDB;

export const connectDB = async () => {
  try {
    if (process.env.NODE_ENV === 'production') {
      // Render: Connect to MongoDB Atlas only
      if (!process.env.MONGO_URI_PRO) {
        throw new Error('MONGO_URI_PRO is missing');
      }

      onlineDB = await mongoose
        .createConnection(process.env.MONGO_URI_PRO)
        .asPromise();

      console.log(`MongoDB Atlas connected: ${onlineDB.host}`);
    } else {
      // Local development: Connect to local MongoDB
      if (!process.env.MONGODB_URI) {
        throw new Error('MONGODB_URI is missing');
      }

      localDB = await mongoose
        .createConnection(process.env.MONGODB_URI)
        .asPromise();

      console.log(`Local MongoDB connected: ${localDB.host}`);
    }
  } catch (error) {
    console.error('Database connection failed:', error.message);
    throw error;
  }
};

export { localDB, onlineDB };
