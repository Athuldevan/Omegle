import { createClient } from "redis";

const REDIS_URL = process.env.REDIS_URL || "redis://localhost:6379";

const redis = createClient({
  url: REDIS_URL,
});

redis.on("error", (error) => {
  console.error("Redis connection error:", error);
});

export default redis;
