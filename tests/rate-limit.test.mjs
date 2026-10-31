import { test } from "node:test";
import assert from "node:assert/strict";
import { createRateLimiter, resetRateLimits } from "../src/lib/rate-limit.js";

test("rate limiter allows within limit", () => {
  resetRateLimits();
  const check = createRateLimiter({ windowMs: 1000, max: 2, scope: "t" });
  assert.doesNotThrow(() => check("u"));
  assert.doesNotThrow(() => check("u"));
});

test("rate limiter blocks over limit", () => {
  resetRateLimits();
  const check = createRateLimiter({ windowMs: 1000, max: 1, scope: "t2" });
  check("u");
  assert.throws(() => check("u"));
});
