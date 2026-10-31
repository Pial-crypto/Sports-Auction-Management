import { test } from "node:test";
import assert from "node:assert/strict";
import { getEnv, getEnvNumber, getEnvBoolean, isProduction } from "../src/lib/env.js";
import { createTTLCache, memoize } from "../src/lib/cache-strategies.js";
import { MemoryTransport, MultiTransport } from "../src/lib/logger-transports.js";

test("env helpers", () => {
  process.env.TEST_NUM = "42";
  process.env.TEST_BOOL = "true";
  assert.equal(getEnvNumber("TEST_NUM"), 42);
  assert.equal(getEnvBoolean("TEST_BOOL"), true);
  assert.equal(getEnv("MISSING", "fallback"), "fallback");
});

test("ttl cache", () => {
  const c = createTTLCache({ ttlMs: 1000 });
  c.set("k", 7);
  assert.equal(c.get("k"), 7);
  c.invalidate("k");
  assert.equal(c.get("k"), undefined);
});

test("memoize", () => {
  let calls = 0;
  const fn = memoize((x) => { calls += 1; return x * 2; });
  assert.equal(fn(3), 6);
  assert.equal(fn(3), 6);
  assert.equal(calls, 1);
});

test("memory transport", () => {
  const t = new MemoryTransport(2);
  t.write({ level: "info", message: "a" });
  t.write({ level: "error", message: "b" });
  assert.equal(t.all().length, 2);
  assert.equal(t.filter("error").length, 1);
});
