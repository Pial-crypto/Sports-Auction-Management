import { test } from "node:test";
import assert from "node:assert/strict";
import { CircuitBreaker } from "../src/lib/circuit-breaker.js";
import { createRetryPolicy } from "../src/lib/retry-policy.js";
import { AsyncQueue } from "../src/lib/async-queue.js";
import { memoizeWithStats } from "../src/lib/memoize-advanced.js";

test("circuit breaker opens", async () => {
  const cb = new CircuitBreaker({ failureThreshold: 2, resetTimeout: 1000 });
  for (let i = 0; i < 2; i++) {
    try { await cb.execute(async () => { throw new Error("fail"); }); } catch {}
  }
  assert.equal(cb.getState(), "open");
  await assert.rejects(() => cb.execute(async () => "ok"));
});

test("retry policy", async () => {
  const policy = createRetryPolicy({ maxAttempts: 2, baseDelay: 1 });
  let attempts = 0;
  const r = await policy.run(async () => {
    attempts += 1;
    if (attempts < 2) throw new Error("fail");
    return "done";
  });
  assert.equal(r, "done");
});

test("async queue", async () => {
  const q = new AsyncQueue(2);
  const results = [];
  await Promise.all([
    q.push(async () => { results.push(1); }),
    q.push(async () => { results.push(2); }),
  ]);
  assert.equal(results.length, 2);
});

test("memoize with stats", () => {
  let calls = 0;
  const fn = memoizeWithStats((x) => { calls += 1; return x + 1; });
  assert.equal(fn(1), 2);
  assert.equal(fn(1), 2);
  assert.equal(calls, 1);
  assert.equal(fn.stats.hits, 1);
  assert.equal(fn.stats.misses, 1);
});
