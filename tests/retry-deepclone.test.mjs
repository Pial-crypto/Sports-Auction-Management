import { test } from "node:test";
import assert from "node:assert/strict";
import { retry, withTimeout } from "../src/lib/retry.js";
import { deepClone, deepEqual } from "../src/lib/deep-clone.js";

test("retry succeeds after failure", async () => {
  let attempts = 0;
  const result = await retry(async () => {
    attempts += 1;
    if (attempts < 2) throw new Error("fail");
    return "ok";
  }, { retries: 3, delayMs: 1 });
  assert.equal(result, "ok");
  assert.equal(attempts, 2);
});

test("retry throws after retries", async () => {
  await assert.rejects(() => retry(async () => { throw new Error("boom"); }, { retries: 1, delayMs: 1 }));
});

test("withTimeout resolves", async () => {
  const r = await withTimeout(Promise.resolve(5), 100);
  assert.equal(r, 5);
});

test("deepClone", () => {
  const obj = { a: 1, b: { c: 2 }, d: [3, 4] };
  const clone = deepClone(obj);
  assert.deepEqual(clone, obj);
  clone.b.c = 99;
  assert.equal(obj.b.c, 2);
});

test("deepEqual", () => {
  assert.equal(deepEqual({ a: 1 }, { a: 1 }), true);
  assert.equal(deepEqual({ a: 1 }, { a: 2 }), false);
});
