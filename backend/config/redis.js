import { createClient } from "redis";

let redisClient = null;
let redisAvailable = false;

try {
  redisClient = createClient({
    username: process.env.REDIS_USERNAME,
    password: process.env.REDIS_PASSWORD,
    socket: {
      host: process.env.REDIS_HOST,
      port: Number(process.env.REDIS_PORT),
      reconnectStrategy: false,
    },
  });

  redisClient.on("error", (err) => {
    redisAvailable = false;
    console.log("Redis Error:", err.message);
  });

  redisClient.on("ready", () => {
    redisAvailable = true;
    console.log("Redis Connected");
  });

  await redisClient.connect();
} catch (error) {
  redisAvailable = false;
  console.log("Redis unavailable. App will continue without cache.");
}

export const getCache = async (key) => {
  try {
    if (!redisClient || !redisAvailable) return null;

    const data = await redisClient.get(key);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.log("Redis GET failed, skipping cache:", error.message);
    return null;
  }
};

export const setCache = async (key, value, ttlSeconds = 3600) => {
  try {
    if (!redisClient || !redisAvailable) return false;

    await redisClient.setEx(key, ttlSeconds, JSON.stringify(value));
    return true;
  } catch (error) {
    console.log("Redis SET failed, continuing without cache:", error.message);
    return false;
  }
};