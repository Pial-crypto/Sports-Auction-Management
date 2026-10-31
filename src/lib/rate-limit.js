// src/lib/rate-limit.js
import { RateLimitError } from "./errors.js";

const buckets = new Map();

function keyFor(identifier, scope) {
  return `${scope}:${identifier}`;
}

function cleanup(now) {
  for (const [k, v] of buckets.entries()) {
    if (v.resetAt <= now) buckets.delete(k);
  }
}

export function createRateLimiter({ windowMs = 60_000, max = 60, scope = "global" } = {}) {
  return function check(identifier) {
    const now = Date.now();
    cleanup(now);
    const key = keyFor(identifier || "anonymous", scope);
    const bucket = buckets.get(key) || { count: 0, resetAt: now + windowMs };
    if (bucket.resetAt <= now) {
      bucket.count = 0;
      bucket.resetAt = now + windowMs;
    }
    bucket.count += 1;
    buckets.set(key, bucket);
    const remaining = Math.max(0, max - bucket.count);
    const resetSeconds = Math.ceil((bucket.resetAt - now) / 1000);
    if (bucket.count > max) {
      throw new RateLimitError(resetSeconds);
    }
    return { remaining, resetSeconds, limit: max };
  };
}

export async function withRateLimit(req, limiter, identifierResolver) {
  const id = typeof identifierResolver === "function" ? identifierResolver(req) : (req?.headers?.get?.("x-forwarded-for") || "anonymous");
  try {
    return limiter(id);
  } catch (err) {
    throw err;
  }
}

export function resetRateLimits() {
  buckets.clear();
}

