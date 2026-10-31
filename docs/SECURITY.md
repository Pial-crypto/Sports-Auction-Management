# Security

## Authentication
- JWT access tokens signed with `JWT_SECRET` (HS256).
- `requireAuth` guard enforces authentication and optional role checks.

## Authorization
- Role-based: admin, organizer, manager, player.
- Sensitive routes (backup, metrics) restricted to admin.

## Transport & Headers
- Middleware sets X-Frame-Options, X-Content-Type-Options, Referrer-Policy.
- CORS configured for API routes.

## Rate Limiting
- In-memory token bucket with Redis-ready extension point.
- Applied per IP/user on sensitive endpoints.

## Input Validation
- `src/lib/validation.js` provides sanitization and field validation.
- Route handlers validate required fields before processing.

## Secrets
- Never commit `.env`. Use `.env.example` as template.
- JWT secret must be >=16 chars; validated at startup via `validateConfig`.

## Audit Logging
- `recordAuditEvent` logs auth, user, tournament, auction, budget, backup actions.

## Backup Security
- Backup endpoints require admin role.
- Backup files stored under `backups/` (gitignored).
