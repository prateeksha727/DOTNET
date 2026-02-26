# Database Schema (PostgreSQL)

## Core Tables
- `users` (local auth + OAuth identity link)
- `products` (normalized canonical products from any source)
- `product_sources` (source metadata + last sync status)
- `price_history` (time-series price + stock snapshots)
- `reviews` (user reviews, moderation state)
- `qa_threads`, `qa_messages` (Q&A)
- `watchlists`
- `alerts`
- `comparison_sheets` (saved user comparisons)
- `source_credentials` (encrypted keys/endpoints, admin managed)

## Notes
- `products.normalized` JSONB stores denormalized specs/features per source.
- Index recommendations:
  - `products(title gin_trgm_ops)` for full-text-ish search
  - `price_history(product_id, captured_at desc)`
  - `alerts(user_id, is_active)`

See starter SQL in `backend/scripts/init.sql`.
