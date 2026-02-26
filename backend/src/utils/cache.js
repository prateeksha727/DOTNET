import { redis } from "../config/redis.js";

export async function cachedJson(key, ttlSeconds, loader) {
  const raw = await redis.get(key);
  if (raw) return JSON.parse(raw);
  const fresh = await loader();
  await redis.set(key, JSON.stringify(fresh), "EX", ttlSeconds);
  return fresh;
}
