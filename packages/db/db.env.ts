import { z } from "zod";
import * as dotenv from 'dotenv';

dotenv.config({ path: '../../.env' });

export const databaseEnviromentSchema = z.object({
  NODE_ENV: z
    .enum(["development", "production", "test"])
    .default("development"),
  POSTGRES_DB_HOST: z.string().min(1),
  POSTGRES_DB_PORT: z.coerce.number().min(1),
  POSTGRES_DB_USER: z.string().min(1),
  POSTGRES_DB_PASSWORD: z.string().min(1),
  POSTGRES_DB_NAME: z.string().min(1),
  POSTGRES_URL: z.string().url(),

  //redis
  REDIS_HOST: z.string().min(1).default("localhost"),
  REDIS_PORT: z.coerce.number().min(1).default(6379),

  //misc
  //PASSWORD_ENCRYPTION_KEY: z.string().min(1),
  //SALT_ROUNDS: z.coerce.number().min(1),
});

export type TDatabaseEnvironment = z.infer<typeof databaseEnviromentSchema>;
export const dbEnv = databaseEnviromentSchema.parse(process.env);
