// src/lib/backup.js
import { spawn } from "child_process";
import fs from "fs";
import path from "path";
import { getLogger } from "./logger.js";
import { ExternalServiceError } from "./errors.js";

const logger = getLogger({ component: "backup" });

export function buildPgDumpCommand({ databaseUrl, outputPath, format = "custom" }) {
  const args = ["--format", format === "custom" ? "c" : "p", "--file", outputPath];
  if (databaseUrl) args.unshift(databaseUrl);
  // pg_dump convention: connection string as final arg
  const finalArgs = ["--format", format === "custom" ? "c" : "p", "--file", outputPath, databaseUrl].filter(Boolean);
  return { command: "pg_dump", args: finalArgs };
}

export function buildRestoreCommand({ databaseUrl, inputPath, format = "custom" }) {
  const args = format === "custom"
    ? ["--dbname", databaseUrl, inputPath]
    : ["-d", databaseUrl, "-f", inputPath];
  const command = format === "custom" ? "pg_restore" : "psql";
  return { command, args };
}

export function ensureBackupDir(dir) {
  if (!fs.existsSync(dir)) fs.mkdirSync(dir, { recursive: true });
  return dir;
}

export function generateBackupName(prefix = "backup") {
  const ts = new Date().toISOString().replace(/[:.]/g, "-");
  return `${prefix}_${ts}.dump`;
}

export async function runCommand(command, args, { cwd } = {}) {
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { cwd, shell: false });
    let stdout = "";
    let stderr = "";
    child.stdout?.on("data", (d) => { stdout += d.toString(); });
    child.stderr?.on("data", (d) => { stderr += d.toString(); });
    child.on("error", (err) => reject(new ExternalServiceError(command, err)));
    child.on("close", (code) => {
      if (code === 0) resolve({ code, stdout, stderr });
      else reject(new ExternalServiceError(command, new Error(`exit ${code}: ${stderr}`)));
    });
  });
}

export async function createPostgresBackup({ databaseUrl, outputDir }) {
  ensureBackupDir(outputDir);
  const filename = generateBackupName("postgres");
  const outputPath = path.join(outputDir, filename);
  const { command, args } = buildPgDumpCommand({ databaseUrl, outputPath });
  logger.info("backup.postgres.start", { outputPath });
  await runCommand(command, args);
  const stats = fs.statSync(outputPath);
  logger.info("backup.postgres.done", { outputPath, size: stats.size });
  return { path: outputPath, size: stats.size, createdAt: new Date().toISOString() };
}

export async function restorePostgresBackup({ databaseUrl, inputPath, dryRun = false }) {
  if (!fs.existsSync(inputPath)) throw new Error(`Backup file not found: ${inputPath}`);
  const stats = fs.statSync(inputPath);
  if (stats.size === 0) throw new Error("Backup file is empty");
  if (dryRun) {
    logger.info("restore.postgres.dryrun", { inputPath, size: stats.size });
    return { dryRun: true, path: inputPath, size: stats.size };
  }
  const { command, args } = buildRestoreCommand({ databaseUrl, inputPath });
  logger.info("restore.postgres.start", { inputPath });
  await runCommand(command, args);
  logger.info("restore.postgres.done", { inputPath });
  return { dryRun: false, path: inputPath, size: stats.size, restoredAt: new Date().toISOString() };
}

export function listBackups(outputDir) {
  if (!fs.existsSync(outputDir)) return [];
  return fs.readdirSync(outputDir)
    .filter((f) => f.endsWith(".dump") || f.endsWith(".sql"))
    .map((f) => {
      const p = path.join(outputDir, f);
      const s = fs.statSync(p);
      return { name: f, path: p, size: s.size, createdAt: s.mtime.toISOString() };
    })
    .sort((a, b) => b.createdAt.localeCompare(a.createdAt));
}

export function enforceRetention(outputDir, keep = 7) {
  const backups = listBackups(outputDir);
  const toDelete = backups.slice(keep);
  for (const b of toDelete) {
    try { fs.unlinkSync(b.path); } catch (e) { logger.warn("backup.retention.delete_failed", { file: b.name, error: e?.message }); }
  }
  return { kept: Math.min(backups.length, keep), deleted: toDelete.length };
}

