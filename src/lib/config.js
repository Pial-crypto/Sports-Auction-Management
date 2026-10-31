// src/lib/config.js
const REQUIRED_IN_PROD = ["JWT_SECRET"];

export function validateConfig() {
  const errors = [];
  const env = process.env.NODE_ENV || "development";
  if (env === "production") {
    for (const key of REQUIRED_IN_PROD) {
      if (!process.env[key]) errors.push(`Missing required env var: ${key}`);
    }
  }
  if (process.env.JWT_SECRET && process.env.JWT_SECRET.length < 16) {
    errors.push("JWT_SECRET must be at least 16 characters");
  }
  return { valid: errors.length === 0, errors, env };
}

export function assertConfig() {
  const result = validateConfig();
  if (!result.valid) {
    throw new Error(`Configuration invalid: ${result.errors.join("; ")}`);
  }
  return result;
}

export function getConfig() {
  return {
    nodeEnv: process.env.NODE_ENV || "development",
    port: Number(process.env.PORT || 3000),
    redisUrl: process.env.REDIS_URL || process.env.REDIS_HOST || null,
    databaseUrl: process.env.DATABASE_URL || null,
    mongoUri: process.env.MONGO_URI || null,
  };
}

