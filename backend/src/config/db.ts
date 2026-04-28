import mongoose from "mongoose";
import Redis from "ioredis";
import { env } from "./env";

export const connectMongo = async () => {
  await mongoose.connect(env.MONGO_URI);
};

export const redisClient = new Redis(env.REDIS_URL);
