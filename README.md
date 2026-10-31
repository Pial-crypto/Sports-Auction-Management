# Sports Auction Management

A full-stack platform for managing sports tournaments, teams, players, auctions, budgets, matches, and analytics. Built with Next.js, PostgreSQL (Prisma), MongoDB, Redis, and a FastAPI machine-learning service.

## Features

- Tournament lifecycle management with approval workflows.
- Live auction engine with real-time bidding via Socket.IO.
- Team and player management, joining requests, and approvals.
- Budget tracking with transactions and reconciliation.
- Match scheduling, statistics, and leaderboards.
- AI-powered player recommendations and market value prediction.
- Announcements, practice sessions, and performance tracking.

## Tech Stack

- **Frontend**: Next.js 15, React 18, MUI, Tailwind CSS.
- **Backend**: Next.js API routes, Prisma ORM, PostgreSQL.
- **Realtime**: Socket.IO + Redis.
- **ML Service**: FastAPI (Random Forest, XGBoost).
- **Data**: PostgreSQL, MongoDB, Redis.

## Getting Started

```bash
npm install
cp .env.example .env   # configure environment variables
npx prisma generate
npx prisma migrate dev
npm run dev
```

Open http://localhost:3000.

## Testing

```bash
npm test
```

## Docker

```bash
docker compose up --build
```

## Project Structure

- `src/app` - Next.js routes and API handlers.
- `src/lib` - Shared libraries (logging, errors, validation, domain logic).
- `src/components` - React components.
- `fastapi` - ML recommendation service.
- `prisma` - Database schema and migrations.

## Security

- JWT-based authentication with role guards.
- Rate limiting and secure headers.
- Audit logging for sensitive operations.
- Backup and restore endpoints (admin only).

## Backup & Recovery

Use the `/api/backup` endpoint or scripts in `scripts/` to create and restore PostgreSQL backups.

## License

Proprietary. All rights reserved.
```
