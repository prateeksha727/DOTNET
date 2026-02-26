/**
 * Converts source-specific payloads (Amazon/eBay/Shopify...) into one canonical shape.
 */
export function normalizeProduct(source, raw) {
  return {
    source,
    externalId: raw.id || raw.asin || raw.itemId,
    title: raw.title || raw.name,
    description: raw.description || "",
    imageUrl: raw.image || raw.thumbnail,
    currency: raw.currency || "USD",
    price: Number(raw.price ?? raw.currentPrice ?? 0),
    rating: Number(raw.rating ?? raw.stars ?? 0),
    reviewCount: Number(raw.reviewCount ?? raw.ratingsTotal ?? 0),
    availability: raw.availability || raw.stockStatus || "unknown",
    specs: raw.specs || {},
    features: raw.features || []
  };
}
