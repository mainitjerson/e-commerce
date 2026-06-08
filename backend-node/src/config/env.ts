import { z } from "zod";
import dotenv from "dotenv";

const schema = z.object({
  PORT: z.string().default("4000"),
  NODE_ENV: z.enum(["development", "production", "test"]),
  MONGODB_URI: z.string().min(1),
  REDIS_URL: z.string().min(1),
  JWT_SECRET: z.string().min(32),
  CLOUDINARY_URL: z.string(),
  LARAVEL_API_URL: z.string().min(1),
});

dotenv.config();
export const env = schema.parse(process.env);
