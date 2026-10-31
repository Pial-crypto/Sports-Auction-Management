# API Reference

## Health
- `GET /api/health` - liveness check.

## Auth
- `POST /api/auth/register` - register user.
- `POST /api/auth/login` - login, returns JWT.

## Tournaments
- `GET /api/tournaments` - list tournaments (filter by status, sport).
- `POST /api/tournaments` - create tournament (admin/organizer).

## Notifications
- `GET /api/notifications` - list for current user.
- `POST /api/notifications` - create notification.

## Metrics
- `GET /api/metrics` - metrics snapshot (admin).

## Backup
- `GET /api/backup` - list backups (admin).
- `POST /api/backup` - create/restore/list backups (admin).

## Conventions
- All responses include `x-correlation-id`.
- Errors follow `{ error: { code, message, correlationId, details? } }`.
- Authentication via `Authorization: Bearer <token>`.
