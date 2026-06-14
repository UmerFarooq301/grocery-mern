// import "dotenv/config";
// import { z } from "zod";

// const envSchema = z.object({
//   NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
//   PORT: z.string().default("5000"),
//   CLIENT_URL: z.string().url("CLIENT_URL must be a valid URL"),

//   MONGODB_URI: z.string().min(1, "MONGODB_URI is required"),

//   ACCESS_TOKEN_SECRET: z
//     .string()
//     .min(32, "ACCESS_TOKEN_SECRET must be at least 32 characters"),
//   ACCESS_TOKEN_EXPIRY: z.string().default("15m"),
//   REFRESH_TOKEN_SECRET: z
//     .string()
//     .min(32, "REFRESH_TOKEN_SECRET must be at least 32 characters"),
//   REFRESH_TOKEN_EXPIRY: z.string().default("7d"),

//   CLOUDINARY_CLOUD_NAME: z.string().optional().default(""),
//   CLOUDINARY_API_KEY: z.string().optional().default(""),
//   CLOUDINARY_API_SECRET: z.string().optional().default(""),
// });

// const parsed = envSchema.safeParse(process.env);

// if (!parsed.success) {
//   console.error("❌ Invalid environment variables:\n");

//   parsed.error.issues.forEach((err) => {
//     console.error(`  ${err.path.join(".")} → ${err.message}`);
//   });

//   process.exit(1);
// }

// export const env = parsed.data;


import dotenv from "dotenv";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config({ path: join(__dirname, "../../../.env") });

import { z } from "zod";

const envSchema = z.object({
  NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
  PORT: z.string().default("5000"),
  CLIENT_URL: z.string().url("CLIENT_URL must be a valid URL"),
  MONGODB_URI: z.string().min(1, "MONGODB_URI is required"),
  ACCESS_TOKEN_SECRET: z.string().min(32, "ACCESS_TOKEN_SECRET must be at least 32 characters"),
  ACCESS_TOKEN_EXPIRY: z.string().default("15m"),
  REFRESH_TOKEN_SECRET: z.string().min(32, "REFRESH_TOKEN_SECRET must be at least 32 characters"),
  REFRESH_TOKEN_EXPIRY: z.string().default("7d"),
  CLOUDINARY_CLOUD_NAME: z.string().min(1, "CLOUDINARY_CLOUD_NAME is required"),
  CLOUDINARY_API_KEY: z.string().min(1, "CLOUDINARY_API_KEY is required"),
  CLOUDINARY_API_SECRET: z.string().min(1, "CLOUDINARY_API_SECRET is required"),
});

const parsed = envSchema.safeParse(process.env);

if (!parsed.success) {
  console.error("❌ Invalid environment variables:\n");
  parsed.error.issues.forEach((err) => {
    console.error(`  ${err.path.join(".")} → ${err.message}`);
  });
  process.exit(1);
}

export const env = parsed.data;