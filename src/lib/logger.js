// src/lib/logger.js
const LEVELS = { debug: 10, info: 20, warn: 30, error: 40, fatal: 50 };

const isProd = process.env.NODE_ENV === "production";

function now() {
  return new Date().toISOString();
}

function normalizeError(error) {
  if (!error) return null;
  if (error instanceof Error) {
    return { name: error.name, message: error.message, stack: error.stack };
  }
  return { message: String(error) };
}

function write(level, message, meta) {
  const entry = {
    timestamp: now(),
    level,
    message,
    ...(meta && typeof meta === "object" ? meta : {}),
  };
  if (entry.error) entry.error = normalizeError(entry.error);
  const line = isProd ? JSON.stringify(entry) : formatDev(entry);
  const stream = level === "error" || level === "fatal" ? console.error : console.log;
  stream(line);
  return entry;
}

function formatDev(entry) {
  const { timestamp, level, message, ...rest } = entry;
  const extras = Object.keys(rest).length ? " " + JSON.stringify(rest) : "";
  return `[${timestamp}] ${level.toUpperCase()} ${message}${extras}`;
}

function createLogger(baseContext = {}) {
  const ctx = { ...baseContext };
  const log = (level, message, meta = {}) => {
    if (LEVELS[level] < LEVELS[process.env.LOG_LEVEL || "info"]) return null;
    return write(level, message, { ...ctx, ...meta });
  };
  return {
    debug: (m, meta) => log("debug", m, meta),
    info: (m, meta) => log("info", m, meta),
    warn: (m, meta) => log("warn", m, meta),
    error: (m, meta) => log("error", m, meta),
    fatal: (m, meta) => log("fatal", m, meta),
    child: (extra) => createLogger({ ...ctx, ...extra }),
    withCorrelationId: (id) => createLogger({ ...ctx, correlationId: id }),
  };
}

const defaultLogger = createLogger({ service: "sports-auction" });

export function getLogger(context) {
  return context ? createLogger(context) : defaultLogger;
}

export function createCorrelationId() {
  return `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 10)}`;
}

export default defaultLogger;

