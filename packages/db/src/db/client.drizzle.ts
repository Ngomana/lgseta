// db.ts
import { drizzle, NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import { dbEnv } from "../../db.env";
import * as schema from "./schema";

const pool = new Pool({
  host: dbEnv.POSTGRES_DB_HOST,
  port: Number(dbEnv.POSTGRES_DB_PORT),
  user: dbEnv.POSTGRES_DB_USER,
  password: dbEnv.POSTGRES_DB_PASSWORD,
  database: dbEnv.POSTGRES_DB_NAME,
  ssl: false,
});

export const db: NodePgDatabase<typeof schema> = drizzle(pool, { schema });
