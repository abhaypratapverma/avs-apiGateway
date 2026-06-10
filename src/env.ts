import env from "dotenv";
import dotenv from "dotenv";

dotenv.config();


export const envConfig = {
  PORT: process.env.PORT || 3000,
  MONOLITH_BASE_URL: process.env.MONOLITH_BASE_URL,
  NODE_ENV: process.env.NODE_ENV || "development",
  JWT_SECRET: process.env.JWT_SECRET,
  LOG_LEVEL: process.env.LOG_LEVEL || "info",
  DB_HOST: process.env.DB_HOST || "localhost",
  DB_PORT: process.env.DB_PORT || 5432,
  DB_USER: process.env.DB_USER || "user",
  DB_PASSWORD: process.env.DB_PASSWORD || "password",
  DB_NAME: process.env.DB_NAME || "database",
};
