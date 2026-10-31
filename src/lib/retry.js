// src/lib/retry.js
export async function retry(fn, { retries = 3, delayMs = 200, backoff = 2, shouldRetry = () => true } = {}) {
  let lastError;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await fn(attempt);
    } catch (err) {
      lastError = err;
      if (attempt === retries || !shouldRetry(err, attempt)) throw err;
      const wait = delayMs * Math.pow(backoff, attempt);
      await new Promise((r) => setTimeout(r, wait));
    }
  }
  throw lastError;
}

export function withTimeout(promise, ms, message = "Operation timed out") {
  return Promise.race([
    promise,
    new Promise((_, reject) => setTimeout(() => reject(new Error(message)), ms)),
  ]);
}
