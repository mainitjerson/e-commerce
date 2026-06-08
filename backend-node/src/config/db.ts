import mongoose from "mongoose";
import Redis from "ioredis";
import { env } from "./env";

export const redis = new Redis(env.REDIS_URL);

redis.on("connect", () => console.log("✅ Redis connected"));
redis.on("error", (e) => console.error("❌ Redis error:", e));

export const connectMongo = async () => {
  await mongoose.connect(env.MONGODB_URI);
  console.log("✅ MongoDB connected");
};
