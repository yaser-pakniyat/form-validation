import mongoose from "mongoose";

export async function connectDB() {
  const MONGODB_URI = process.env.MONGODB_URI;

  if (!MONGODB_URI) {
    throw new Error("MONGODB_URI is not defined in environment variables");
  }

  try {
    if (mongoose.connection.readyState === 1) {
      return;
    } else {
      await mongoose.connect(MONGODB_URI);
      console.info("connected to db");
    }
  } catch (error) {
    console.error("connection to db has error:", error);
  }
}
