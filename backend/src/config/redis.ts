import Redis from "ioredis";

const redis = new Redis({ url: "http://localhost:6379" });

redis.on("connect", () => {
  console.log("✅ Redis connected");
});

redis.on("error", (err) => {
  console.error("❌ Redis Error:", err);
});

export default redis;
