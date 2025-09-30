import type { Config } from "drizzle-kit";

import { dbEnv } from "./db.env";

if (!dbEnv.POSTGRES_URL) {
  throw new Error("Missing POSTGRES_URL");
}

export default {
  schema: "./src/db/schema.ts",
  dialect: "postgresql",
  dbCredentials: {
    host: dbEnv.POSTGRES_DB_HOST,
    port: dbEnv.POSTGRES_DB_PORT,
    user: dbEnv.POSTGRES_DB_USER,
    password: dbEnv.POSTGRES_DB_PASSWORD!,
    database: dbEnv.POSTGRES_DB_NAME!,
    ssl: false,
  },
  schemaFilter: ["public"],
  casing: "snake_case",
} satisfies Config;
