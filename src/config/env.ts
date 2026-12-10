import dotenv from 'dotenv';
import path from 'path';

// APP_ENV selects the file: dev | qa | prod  ->  .env.<APP_ENV>
const appEnv = process.env.APP_ENV || 'dev';
dotenv.config({ path: path.resolve(process.cwd(), `.env.${appEnv}`) });

export const env = {
  appEnv,
  nodeEnv: process.env.NODE_ENV || 'development',
  port: Number(process.env.PORT) || 3000,
  databaseUrl: process.env.DATABASE_URL || '',
  redisUrl: process.env.REDIS_URL || 'redis://localhost:6379',
  jwtSecret: process.env.JWT_SECRET || 'change-me',
  logLevel: process.env.LOG_LEVEL || 'info',
};
