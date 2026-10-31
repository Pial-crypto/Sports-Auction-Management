// src/app/api/backup/route.js
import fs from "fs";
import path from "path";
import { withHandler, jsonBody } from "@/lib/api-handler";
import { requireAuth } from "@/lib/auth-guard";
import { createPostgresBackup, listBackups, enforceRetention, restorePostgresBackup } from "@/lib/backup";
import { recordAuditEvent } from "@/lib/audit-log";

const BACKUP_DIR = path.join(process.cwd(), "backups");

async function postHandler(req, { logger }) {
  const user = requireAuth(req, { roles: ["admin", "organizer"] });
  const body = await jsonBody(req);
  const action = body?.action || "create";

  if (action === "create") {
    const result = await createPostgresBackup({ databaseUrl: process.env.DATABASE_URL, outputDir: BACKUP_DIR });
    enforceRetention(BACKUP_DIR, body?.keep || 7);
    recordAuditEvent({ actor: user?.email || user?.id, action: "backup.run", resource: "postgres", resourceId: result.path });
    return { body: { ok: true, backup: result }, status: 201 };
  }

  if (action === "restore") {
    if (!body?.path) throw new Error("Backup path required");
    const result = await restorePostgresBackup({ databaseUrl: process.env.DATABASE_URL, inputPath: body.path, dryRun: !!body.dryRun });
    recordAuditEvent({ actor: user?.email || user?.id, action: "backup.restore", resource: "postgres", resourceId: body.path, metadata: { dryRun: !!body.dryRun } });
    return { body: { ok: true, restore: result }, status: 200 };
  }

  if (action === "list") {
    return { body: { backups: listBackups(BACKUP_DIR) }, status: 200 };
  }

  throw new Error(`Unknown action: ${action}`);
}

export const POST = withHandler(postHandler);

export const GET = withHandler(async (req) => {
  requireAuth(req);
  return { body: { backups: listBackups(BACKUP_DIR) }, status: 200 };
});

