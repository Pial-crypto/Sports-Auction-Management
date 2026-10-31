// scripts/backup.js
import { createPostgresBackup, listBackups, enforceRetention } from "../src/lib/backup.js";
import path from "path";

const BACKUP_DIR = path.join(process.cwd(), "backups");
const keep = Number(process.argv[2] || 7);

(async () => {
  try {
    const result = await createPostgresBackup({ databaseUrl: process.env.DATABASE_URL, outputDir: BACKUP_DIR });
    console.log("Backup created:", result.path, result.size, "bytes");
    const retention = enforceRetention(BACKUP_DIR, keep);
    console.log("Retention:", retention);
    console.log("Available backups:", listBackups(BACKUP_DIR).length);
  } catch (err) {
    console.error("Backup failed:", err?.message || err);
    process.exit(1);
  }
})();
