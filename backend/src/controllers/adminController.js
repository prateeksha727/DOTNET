import { redis } from "../config/redis.js";

const sourceConfigs = [];

export async function listSources(req, res) {
  res.json(sourceConfigs);
}

export async function upsertSource(req, res) {
  sourceConfigs.push(req.body);
  res.status(201).json(req.body);
}

export async function cacheStatus(req, res) {
  const info = await redis.info("memory");
  res.json({ redis: info });
}

export async function health(req, res) {
  res.json({ service: "commercecompare-api", status: "ok", timestamp: new Date().toISOString() });
}
