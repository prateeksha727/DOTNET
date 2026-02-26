import { randomUUID } from "crypto";
import { schedulePriceAlert } from "../services/alertsQueue.js";

const watchlists = new Map();
const alerts = [];

export async function getWatchlist(req, res) {
  res.json({ items: watchlists.get(req.user.sub) || [] });
}

export async function addWatchlist(req, res) {
  const existing = watchlists.get(req.user.sub) || [];
  existing.push(req.body.productId);
  watchlists.set(req.user.sub, existing);
  res.json({ items: existing });
}

export async function createAlert(req, res) {
  const alert = { id: randomUUID(), userId: req.user.sub, ...req.body };
  alerts.push(alert);
  await schedulePriceAlert(alert);
  res.status(201).json(alert);
}
