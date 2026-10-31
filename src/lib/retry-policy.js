// src/lib/retry-policy.js
export function createRetryPolicy({ maxAttempts = 3, baseDelay = 100, maxDelay = 5000, factor = 2, jitter = true } = {}) {
  return {
    maxAttempts,
    async run(fn) {
      let lastErr;
      for (let attempt = 1; attempt <= maxAttempts; attempt++) {
        try {
          return await fn(attempt);
        } catch (err) {
          lastErr = err;
          if (attempt === maxAttempts) throw err;
          let delay = Math.min(baseDelay * Math.pow(factor, attempt - 1), maxDelay);
          if (jitter) delay = delay * (0.5 + Math.random() * 0.5);
          await new Promise((r) => setTimeout(r, delay));
        }
      }
      throw lastErr;
    },
  };
}
