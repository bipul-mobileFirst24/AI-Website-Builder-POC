import mongoose from "mongoose";

let isConnected = false;

export async function connectDB(uri) {
  if (!uri) {
    throw new Error("MONGODB_URI is not set");
  }
  if (isConnected) return mongoose.connection;

  mongoose.set("strictQuery", true);
  await mongoose.connect(uri, {
    serverSelectionTimeoutMS: 5000,
  });
  isConnected = true;
  console.log("[db] connected to MongoDB");
  return mongoose.connection;
}

export function isDBConnected() {
  return mongoose.connection?.readyState === 1;
}
