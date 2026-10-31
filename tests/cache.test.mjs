import { test } from "node:test";
import assert from "node:assert/strict";
import { MemoryCache, getOrSet } from "../src/lib/cache.js";

test("cache set/get", () => {
  const c = new MemoryCache({ ttlMs: 1000 });
  c.set("k", 42);
  assert.equal(c.get("k"), 42);
});

test("cache expiry", async () => {
  const c = new MemoryCache({ ttlMs: 10 });
  c.set("k", 42, 10);
  await new Promise((r) => setTimeout(r, 20));
  assert.equal(c.get("k"), undefined);
});

test("getOrSet", async () => {
  const c = new MemoryCache();
  const v = await getOrSet(c, "x", async () => 7);
  assert.equal(v, 7);
  const v2 = await getOrSet(c, "x", async () => 9);
  assert.equal(v2, 7);
});
