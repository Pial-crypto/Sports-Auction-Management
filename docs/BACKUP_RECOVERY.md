# Backup and Recovery

## Create Backup
```bash
node scripts/backup.js 7
```
Or POST `/api/backup` with `{ "action": "create" }`.

## List Backups
GET `/api/backup` (admin).

## Restore
```bash
node scripts/restore.js backups/<file>.dump --dry-run
node scripts/restore.js backups/<file>.dump
```
Or POST `/api/backup` with `{ "action": "restore", "path": "...", "dryRun": true }`.

## Retention
Default keeps last 7 backups. Configurable via argument or request body.

## Verification
- Restore checks file existence and non-zero size.
- Dry-run mode validates without modifying database.

## Recovery Runbook
1. Stop application.
2. Restore latest backup.
3. Verify database connectivity.
4. Restart application.
5. Run smoke tests (health endpoint).
