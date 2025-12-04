import { createClient } from "redis";

const host = process.env.REDIS_HOST || "127.0.0.1";
const port = process.env.REDIS_PORT ? Number(process.env.REDIS_PORT) : 6379;

const redisClient = createClient({
  socket: { host, port }
});

redisClient.on("error", (err) => console.error("Redis error:", err));

(async () => {
  try {
    await redisClient.connect();
    console.log(`Connected to Redis at ${host}:${port}`);
  } catch (err) {
    console.error("Failed to connect to Redis:", err);
  }
})();

export { redisClient };