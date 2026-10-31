// scripts/restore.js
import { restorePostgresBackup, listBackups } from "../src/lib/backup.js";
import path from "path";

const BACKUP_DIR = path.join(process.cwd(), "backups");
const target = process.argv[2];
const dryRun = process.argv.includes("--dry-run");

(async () => {
  try {
    let inputPath = target;
    if (!inputPath) {
      const backups = listBackups(BACKUP_DIR);
      if (!backups.length) throw new Error("No backups available");
      inputPath = backups[0].path;
    }
    const result = await restorePostgresBackup({ databaseUrl: process.env.DATABASE_URL, inputPath, dryRun });
    console.log("Restore result:", JSON.stringify(result, null, 2));
  } catch (err) {
    console.error("Restore failed:", err?.message || err);
    process.exit(1);
  }
})();
