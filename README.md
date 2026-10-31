# Sports Auction Management

A full-stack platform for managing sports tournaments, teams, players, auctions, budgets, matches, and analytics.

## Tech Stack

- **Frontend**: Next.js 15, React 18, MUI
- **Backend**: Next.js API routes, Prisma ORM, PostgreSQL
- **Realtime**: Socket.IO + Redis
- **ML Service**: FastAPI (Random Forest, XGBoost)
- **Data**: PostgreSQL, MongoDB, Redis

## Prerequisites

- Node.js 20+
- npm 10+
- PostgreSQL 14+
- MongoDB 6+
- Redis 7+
- Python 3.11+ (for ML service)

## Setup

### 1. Clone

```bash
git clone https://github.com/Pial-crypto/Sports-Auction-Management.git
cd Sports-Auction-Management
git checkout feature/production-hardening
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment

```bash
cp .env.example .env
```

Edit `.env` and set `DATABASE_URL`, `MONGO_URI`, `REDIS_URL`, `JWT_SECRET`.

### 4. Database

```bash
npx prisma generate
npx prisma migrate dev
```

### 5. Run development server

```bash
npm run dev
```

Open http://localhost:3000.

### 6. ML service (optional)

```bash
cd fastapi
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```

## Testing

```bash
npm test
```

## Docker

```bash
docker compose up --build
```

## Project Structure

- `src/app` - Next.js routes and API handlers
- `src/lib` - Shared libraries and domain logic
- `src/components` - React components
- `src/services` - Service layer
- `src/data` - Data access repositories
- `src/models` - Domain models
- `src/validators` - Validation classes
- `src/controllers` - Controller layer
- `src/features` - Feature modules
- `src/helpers` - Helper classes
- `src/adapters` - External integration adapters
- `src/providers` - React context providers
- `src/hooks` - Custom React hooks
- `fastapi` - ML recommendation service
- `prisma` - Database schema and migrations
- `tests` - Unit, integration, e2e, security, performance tests
- `docs` - Architecture, security, API reference

## Security

- JWT authentication with role-based access control
- Rate limiting and secure headers
- Audit logging for sensitive operations
- Input validation and sanitization

## Backup & Recovery

```bash
node scripts/backup.js
node scripts/restore.js backups/<file>.dump --dry-run
```

## License

Proprietary. All rights reserved.
```
