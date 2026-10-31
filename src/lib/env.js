// src/lib/env.js
export function getEnv(key, fallback = undefined) {
  const value = process.env[key];
  if (value === undefined || value === null || value === "") return fallback;
  return value;
}

export function getEnvNumber(key, fallback = 0) {
  const value = getEnv(key);
  if (value === undefined) return fallback;
  const num = Number(value);
  return Number.isFinite(num) ? num : fallback;
}

export function getEnvBoolean(key, fallback = false) {
  const value = getEnv(key);
  if (value === undefined) return fallback;
  return ["true", "1", "yes", "on"].includes(String(value).toLowerCase());
}

export function requireEnv(keys) {
  const missing = keys.filter((k) => !process.env[k]);
  if (missing.length) throw new Error(`Missing required env vars: ${missing.join(", ")}`);
  return true;
}

export function isProduction() { return process.env.NODE_ENV === "production"; }
export function isDevelopment() { return process.env.NODE_ENV !== "production"; }
export function isTest() { return process.env.NODE_ENV === "test"; }
