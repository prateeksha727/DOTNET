import { normalizeProduct } from "./normalizer.js";

async function mockAmazon(query) {
  return [{ asin: "AMZ-1", title: `${query} Pro`, currentPrice: 899, rating: 4.6, reviewCount: 2121, stockStatus: "in_stock", specs: { ram: "16GB", storage: "512GB" }, features: ["Fast charge", "OLED"] }];
}

async function mockEbay(query) {
  return [{ itemId: "EBY-22", name: `${query} Plus`, price: 849, stars: 4.2, ratingsTotal: 980, availability: "limited", specs: { ram: "12GB", storage: "256GB" }, features: ["Dual SIM", "5G"] }];
}

export async function aggregateProducts(query) {
  const [amazon, ebay] = await Promise.all([mockAmazon(query), mockEbay(query)]);
  return [
    ...amazon.map((p) => normalizeProduct("amazon", p)),
    ...ebay.map((p) => normalizeProduct("ebay", p))
  ];
}
