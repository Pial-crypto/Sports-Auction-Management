import { test } from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { buildPgDumpCommand, buildRestoreCommand, generateBackupName, listBackups, enforceRetention, ensureBackupDir } from "../src/lib/backup.js";

test("buildPgDumpCommand", () => {
  const c = buildPgDumpCommand({ databaseUrl: "postgres://x", outputPath: "out.dump" });
  assert.equal(c.command, "pg_dump");
  assert.ok(c.args.includes("out.dump"));
});

test("buildRestoreCommand custom", () => {
  const c = buildRestoreCommand({ databaseUrl: "postgres://x", inputPath: "in.dump", format: "custom" });
  assert.equal(c.command, "pg_restore");
});

test("generateBackupName", () => {
  const n = generateBackupName("db");
  assert.ok(n.startsWith("db_"));
  assert.ok(n.endsWith(".dump"));
});

test("listBackups and retention", () => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bk-"));
  ensureBackupDir(dir);
  fs.writeFileSync(path.join(dir, "a.dump"), "x");
  fs.writeFileSync(path.join(dir, "b.dump"), "y");
  const list = listBackups(dir);
  assert.equal(list.length, 2);
  const r = enforceRetention(dir, 1);
  assert.equal(r.deleted, 1);
  assert.equal(listBackups(dir).length, 1);
});
