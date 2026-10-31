import { test } from "node:test";
import assert from "node:assert/strict";
import { Mutex } from "../src/lib/mutex.js";
import { Semaphore } from "../src/lib/semaphore.js";
import { createDeferred, createLatch } from "../src/lib/deferred.js";
import { CancellationToken } from "../src/lib/cancellation.js";

test("mutex serializes", async () => {
  const m = new Mutex();
  const order = [];
  await Promise.all([
    m.runExclusive(async () => { order.push("a-start"); await new Promise((r) => setTimeout(r, 10)); order.push("a-end"); }),
    m.runExclusive(async () => { order.push("b"); }),
  ]);
  assert.deepEqual(order, ["a-start", "a-end", "b"]);
});

test("semaphore limits", async () => {
  const s = new Semaphore(1);
  let concurrent = 0;
  let maxConcurrent = 0;
  await Promise.all([
    s.runExclusive(async () => { concurrent++; maxConcurrent = Math.max(maxConcurrent, concurrent); await new Promise((r) => setTimeout(r, 10)); concurrent--; }),
    s.runExclusive(async () => { concurrent++; maxConcurrent = Math.max(maxConcurrent, concurrent); await new Promise((r) => setTimeout(r, 10)); concurrent--; }),
  ]);
  assert.equal(maxConcurrent, 1);
});

test("deferred and latch", async () => {
  const d = createDeferred();
  setTimeout(() => d.resolve(42), 5);
  assert.equal(await d.promise, 42);

  const latch = createLatch(2);
  setTimeout(() => { latch.countDown(); latch.countDown(); }, 5);
  await latch.wait();
  assert.equal(latch.remaining, 0);
});

test("cancellation token", () => {
  const t = new CancellationToken();
  let called = false;
  t.onCancel(() => { called = true; });
  t.cancel();
  assert.equal(t.isCancelled, true);
  assert.equal(called, true);
  assert.throws(() => t.throwIfCancelled());
});
