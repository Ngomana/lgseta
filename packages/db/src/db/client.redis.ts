import "server-only";

import { Redis } from "ioredis";
import { dbEnv } from "../../db.env";

const host = dbEnv.REDIS_HOST;
const port = Number(dbEnv.REDIS_PORT);

// Create a new Redis instance
const redis = new Redis({
  host, // or your Redis host
  port, // default Redis port
  //password: process.env.REDIS_PASSWORD,
});

redis.on("connect", () => {
  console.log("Connected to Redis");
});

redis.on("error", (err) => {
  console.error("Redis error", err);
  throw err;
});

export { redis };
