import mongoose from "mongoose";
import { env } from "./env.js";

let isConnected = false;

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(env.MONGO_URI, {
      dbName: env.MONGO_DB_NAME,
      serverSelectionTimeoutMS: 5000,
    });
    console.log(`MongoDB Connected: ${conn.connection.host}/${conn.connection.name}`);
    isConnected = true;
  } catch (error) {
    console.error("MongoDB Connection Error:", error.message);
    console.warn("Falling back to local/in-memory airport search. The application will remain functional.");
    isConnected = false;
  }
};

export const getDBConnectionStatus = () => isConnected;
export default connectDB;
