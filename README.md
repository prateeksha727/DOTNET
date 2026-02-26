# CommerceCompare — E-commerce Platform Comparison Portal

CommerceCompare is a production-ready starter monorepo for aggregating and comparing products across Amazon/eBay/Shopify-like sources.

## Tech Stack
- **Frontend:** Next.js 14 (App Router), TailwindCSS
- **Backend:** Node.js + Express
- **Database:** PostgreSQL
- **Cache + queues:** Redis + BullMQ
- **Auth:** Email/password + OAuth (Google/GitHub)
- **Charts:** Recharts
- **Containerization:** Docker + docker-compose
- **CI:** GitHub Actions

## Monorepo Structure
```txt
.
├── backend/                 # Express API
├── frontend/                # Next.js web app
├── docs/                    # API spec, schema, wireframes, architecture notes
├── docker-compose.yml
└── .github/workflows/ci.yml
```

## Quick Start (Local)
1. Copy env files:
   - `cp backend/.env.example backend/.env`
   - `cp frontend/.env.example frontend/.env.local`
2. Start stack:
   - `docker compose up --build`
3. Access:
   - Frontend: http://localhost:3000
   - Backend: http://localhost:4000
   - Health: http://localhost:4000/health

## Core Features Included
- Product search + auto-suggest
- Side-by-side comparison sheets (2–5 products)
- Price history chart endpoint + UI
- User reviews + Q&A API stubs
- Watchlist + price drop alerts
- OAuth + email auth starter
- Admin panel for source config, moderation, cache/system status
- Unified product normalization service for external sources

## Production Deployment
See `docs/deployment.md` for Docker image build/push, managed PostgreSQL + Redis, and cloud deployment guidance.

