# Implementation Plan - Sports Auction Management

## Current State

- **Stack**: Next.js 15 (React 18), Node/Express socket server, FastAPI (Python ML), Prisma + PostgreSQL, MongoDB, Redis, Supabase.
- **Frontend**: ~176 JSX + 258 JS files under `src/`.
- **Backend**: Next.js API routes under `src/app/api`, FastAPI routers under `fastapi/`, Prisma schema/migrations.
- **Realtime**: Socket.IO server (`src/socket-server`).
- **ML**: RandomForest/XGBoost/pass-buy/cricket models served via FastAPI.
- **Quality gaps**: no automated tests, no centralized logging, inconsistent error handling, no backup/recovery, no Docker/CI, secrets in `.env`, compiled `dist` artifacts committed.

## Goals

- Reach and sustain **10,000+ genuinely authored source LOC** (currently ~36k eligible after excluding generated/vendor/migration directories).
- Production-ready hardening: logging, error handling, validation, security, backup/recovery, observability.
- Add tests, documentation, Docker, and CI/CD.
- Incremental commits on feature branches only.

## Milestones

### M1 - Foundation & Observability (target ~1,800 LOC)
- Centralized logger with levels, correlation IDs, structured JSON output.
- Unified API error model and `withHandler` wrapper for Next.js route handlers.
- Input validation helpers (zod-like) and sanitization.
- Request/response logging middleware.
- Health check endpoints (liveness/readiness).
- Tests for logger, errors, validation.

### M2 - Security Hardening (target ~1,500 LOC)
- Auth guard utilities (JWT verification, role-based access).
- Rate limiting middleware (Redis-backed with in-memory fallback).
- CSRF and secure header helpers.
- Secret/config validation at startup.
- Audit log persistence model + writer.
- Security-focused tests.

### M3 - Data Integrity, Backup & Recovery (target ~2,000 LOC)
- Backup service for PostgreSQL (pg_dump orchestration) and MongoDB.
- Restore service with verification and dry-run.
- Scheduled backup runner and retention policy.
- Backup status/reporting API.
- Recovery runbook documentation.
- Tests for backup/restore logic.

### M4 - Domain Features (target ~2,500 LOC)
- Tournament lifecycle state machine with transition validation.
- Auction engine improvements: bid validation, anti-sniping, reserve price checks.
- Budget ledger with transactional updates and reconciliation.
- Player performance analytics aggregation.
- Notification service (in-app + email abstraction).
- Tests for domain logic.

### M5 - Frontend Quality (target ~1,500 LOC)
- Reusable error boundaries and loading states.
- Form validation hooks.
- API client with retry/timeout/cancellation.
- Accessibility improvements.
- Component tests.

### M6 - Infrastructure, Docker & CI/CD (target ~700 LOC + config)
- Multi-stage Dockerfile for Next.js.
- Docker Compose for app + Postgres + Redis + Mongo + FastAPI.
- GitHub Actions CI: lint, typecheck, test, build, security scan.
- Release workflow and environment templates.

### M7 - Documentation (target ~500 LOC)
- Architecture overview, API reference, runbooks, contributing guide.
- ADRs for key decisions.

## Task Breakdown

### Phase 1 (M1)
1. Create `src/lib/logger.js` - structured logger. (120 LOC)
2. Create `src/lib/errors.js` - error classes + serializer. (150 LOC)
3. Create `src/lib/validation.js` - validators. (200 LOC)
4. Create `src/lib/api-handler.js` - `withHandler`. (180 LOC)
5. Create `src/app/api/health/route.js`. (80 LOC)
6. Create `src/middleware.js` request logging. (120 LOC)
7. Tests under `tests/`. (600 LOC)
8. Update docs. (200 LOC)

### Phase 2 (M2)
... (see milestones)

## Dependencies
- M2 depends on M1 (logger, errors).
- M3 depends on M1, M2 (audit logging).
- M4 depends on M1-M3.
- M5 depends on M1, M4.
- M6 depends on M1-M5.
- M7 continuous.

## Estimated LOC Summary
| Milestone | Estimated LOC |
|---|---|
| M1 | 1,800 |
| M2 | 1,500 |
| M3 | 2,000 |
| M4 | 2,500 |
| M5 | 1,500 |
| M6 | 700 |
| M7 | 500 |
| **Total** | **10,500** |

## Tracking
Progress is tracked by checking off tasks below and recording commits.

- [ ] M1 Foundation & Observability
- [ ] M2 Security Hardening
- [ ] M3 Backup & Recovery
- [ ] M4 Domain Features
- [ ] M5 Frontend Quality
- [ ] M6 Infrastructure
- [ ] M7 Documentation
