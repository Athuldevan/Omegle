import { createClient } from "redis";

const REDIS_URL = process.env.REDIS_URL || "redis://127.0.0.1:6379";

const redis = createClient({
  url: REDIS_URL,
});

redis.on("error", (error) => {
  console.error("Redis connection error:", error);
});

export default redis;
