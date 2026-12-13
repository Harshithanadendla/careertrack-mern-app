import mongoose from 'mongoose';
import { env } from './env.js';

export async function connectDB(dbName = env.mongoDbName) {
  mongoose.set('strictQuery', true);
  const conn = await mongoose.connect(env.mongoUri, {
    dbName,
    serverSelectionTimeoutMS: 10000,
  });
  console.log(`MongoDB connected: ${conn.connection.host}/${conn.connection.name}`);
  return conn;
}

export async function disconnectDB() {
  await mongoose.disconnect();
}
