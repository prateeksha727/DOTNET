# Deployment Guide

## Docker
```bash
docker compose up --build
```
Services:
- `frontend` on `:3000`
- `backend` on `:4000`
- `postgres` on `:5432`
- `redis` on `:6379`

## Production Steps
1. Build/push images from root:
   - `docker build -t <registry>/commercecompare-api:latest backend`
   - `docker build -t <registry>/commercecompare-web:latest frontend`
2. Provision managed PostgreSQL + Redis.
3. Inject secrets (JWT, OAuth client secrets, DB URLs).
4. Run DB migrations (`backend/scripts/init.sql` at minimum).
5. Deploy containers on ECS/Kubernetes/Render/Fly.io.
6. Configure CDN + TLS + WAF.

## CI/CD
GitHub Actions workflow runs install, lint, and build for backend/frontend on push/PR.
Add deployment job with OIDC to your cloud provider for continuous delivery.
