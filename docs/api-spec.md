# API Specification (REST + Optional GraphQL)

Base URL: `/api`

## Auth
- `POST /auth/register` — email/password registration
- `POST /auth/login` — returns JWT
- `GET /auth/oauth/:provider/callback` — OAuth callback placeholder

## Products
- `GET /products/search?q=iphone&page=1&pageSize=20&minPrice=500&maxPrice=1000&source=amazon`
- `GET /products/suggest?q=iph`
- `POST /products/compare` body:
```json
{ "ids": ["amazon:AMZ-1", "ebay:EBY-22"] }
```
- `GET /products/:id/price-history`

## User
- `GET /user/watchlist`
- `POST /user/watchlist` body: `{ "productId": "amazon:AMZ-1" }`
- `POST /user/alerts` body: `{ "productId": "amazon:AMZ-1", "targetPrice": 799 }`

## Admin
- `GET /admin/sources`
- `POST /admin/sources`
- `GET /admin/cache`

## Example Responses
### Product Search
```json
{
  "page": 1,
  "pageSize": 20,
  "total": 2,
  "items": [{ "source": "amazon", "externalId": "AMZ-1", "title": "iphone Pro", "price": 899 }]
}
```

### Compare
```json
{
  "fields": ["price", "rating", "availability", "specs", "features"],
  "items": [{ "source": "amazon", "externalId": "AMZ-1", "price": 899 }]
}
```

## Optional GraphQL Schema
```graphql
type Query {
  searchProducts(query: String!, page: Int, pageSize: Int): ProductSearchResult!
  compareProducts(ids: [ID!]!): ComparisonResult!
  priceHistory(id: ID!): PriceHistory!
}

type Mutation {
  addWatchlist(productId: ID!): Watchlist!
  createAlert(input: AlertInput!): Alert!
}
```
