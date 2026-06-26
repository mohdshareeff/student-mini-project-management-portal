import mongoose from "mongoose";

global.useMemoryStore = false;

export async function connectDB() {
  const mongoUri = process.env.MONGO_URI;

  if (!mongoUri) {
    global.useMemoryStore = true;
    console.warn("MONGO_URI missing. Using in-memory fallback store.");
    return;
  }

  try {
    await mongoose.connect(mongoUri, { serverSelectionTimeoutMS: 2500 });
    global.useMemoryStore = false;
    console.log("MongoDB connected");
  } catch (error) {
    global.useMemoryStore = true;
    console.warn("MongoDB unavailable. Using in-memory fallback store.");
    console.warn(error.message);
  }
}
