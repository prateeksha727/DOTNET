import { aggregateProducts } from "../services/sources.js";
import { cachedJson } from "../utils/cache.js";

export async function searchProducts(req, res) {
  const { q = "", page = 1, pageSize = 20 } = req.query;
  const cacheKey = `search:${q}:${page}:${pageSize}`;
  const data = await cachedJson(cacheKey, 60, async () => {
    const products = await aggregateProducts(q);
    return {
      page: Number(page),
      pageSize: Number(pageSize),
      total: products.length,
      items: products
    };
  });
  res.json(data);
}

export async function suggestProducts(req, res) {
  const { q = "" } = req.query;
  const products = await aggregateProducts(q);
  res.json(products.map((p) => ({ id: `${p.source}:${p.externalId}`, title: p.title })).slice(0, 8));
}

export async function compareProducts(req, res) {
  const { ids = [] } = req.body;
  if (ids.length < 2 || ids.length > 5) return res.status(400).json({ error: "Select 2-5 products" });
  const items = (await aggregateProducts("Phone")).filter((p) => ids.includes(`${p.source}:${p.externalId}`));
  res.json({
    fields: ["price", "rating", "availability", "specs", "features"],
    items
  });
}

export async function productPriceHistory(req, res) {
  const { id } = req.params;
  const now = Date.now();
  const points = Array.from({ length: 30 }).map((_, i) => ({
    at: new Date(now - (29 - i) * 86400000).toISOString(),
    price: 900 - Math.round(Math.random() * 120)
  }));
  res.json({ productId: id, points });
}
