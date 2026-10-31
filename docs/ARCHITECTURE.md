# Architecture

## Overview
Sports Auction Management is a full-stack web application combining a Next.js frontend, Next.js API routes, a Socket.IO realtime layer, a Prisma/PostgreSQL data store, MongoDB for auxiliary data, Redis for caching/state, and a FastAPI ML service.

## Layers
- **Presentation**: React components under `src/components` and pages under `src/app`.
- **API**: Route handlers under `src/app/api`, wrapped by `withHandler` for consistent errors/logging.
- **Domain**: Pure logic in `src/lib` (tournament state, auction engine, budget ledger, analytics, match service, etc.).
- **Data**: Prisma models in `prisma/schema.prisma`; MongoDB via mongoose; Redis via ioredis.
- **Realtime**: Socket.IO server in `src/socket-server`.
- **ML**: FastAPI routers in `fastapi/routers`.

## Cross-cutting
- Logging: `src/lib/logger.js`.
- Errors: `src/lib/errors.js`.
- Validation: `src/lib/validation.js`.
- Auth: `src/lib/auth-guard.js`.
- Rate limiting: `src/lib/rate-limit.js`.
- Audit: `src/lib/audit-log.js`.
- Metrics: `src/lib/metrics.js`.
- Backup: `src/lib/backup.js`.

## Data Flow
Client -> Next.js API (withHandler) -> Prisma/DB or FastAPI -> Response. Realtime updates flow through Socket.IO + Redis.

## Deployment
Docker Compose orchestrates app, postgres, redis, mongo, fastapi. CI via GitHub Actions.
