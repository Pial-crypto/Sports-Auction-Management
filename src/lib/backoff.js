// src/lib/backoff.js
export function exponentialBackoff(attempt, { base = 100, factor = 2, max = 30000, jitter = true } = {}) {
  let delay = Math.min(base * Math.pow(factor, attempt), max);
  if (jitter) delay = delay * (0.5 + Math.random() * 0.5);
  return Math.round(delay);
}

export function linearBackoff(attempt, { base = 100, increment = 100, max = 30000 } = {}) {
  return Math.min(base + attempt * increment, max);
}

export function constantBackoff({ delay = 1000 } = {}) {
  return delay;
}

export async function waitBackoff(attempt, strategy = "exponential", options = {}) {
  const delay = strategy === "linear" ? linearBackoff(attempt, options) : strategy === "constant" ? constantBackoff(options) : exponentialBackoff(attempt, options);
  await new Promise((r) => setTimeout(r, delay));
  return delay;
}
