import { Queue } from "bullmq";
import { env } from "../config/env.js";

export const alertsQueue = new Queue("price-alerts", {
  connection: { url: env.redisUrl }
});

export async function schedulePriceAlert(alert) {
  await alertsQueue.add("evaluate-alert", alert, { removeOnComplete: true });
}
