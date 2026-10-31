// src/lib/session-manager.js
import { ValidationError, NotFoundError } from "./errors.js";
import { createCorrelationId } from "./logger.js";

const sessions = new Map();

export function createSession({ userId, ttlMs = 3600_000 } = {}) {
  if (!userId) throw new ValidationError("userId is required");
  const id = createCorrelationId();
  const now = Date.now();
  const record = {
    id,
    userId,
    createdAt: now,
    expiresAt: now + ttlMs,
    lastActivityAt: now,
    data: {},
  };
  sessions.set(id, record);
  return record;
}

export function getSession(id) {
  const s = sessions.get(id);
  if (!s) throw new NotFoundError("Session", id);
  if (s.expiresAt < Date.now()) {
    sessions.delete(id);
    throw new NotFoundError("Session", id);
  }
  return s;
}

export function touchSession(id) {
  const s = getSession(id);
  s.lastActivityAt = Date.now();
  sessions.set(id, s);
  return s;
}

export function setSessionData(id, key, value) {
  const s = getSession(id);
  s.data[key] = value;
  sessions.set(id, s);
  return s;
}

export function destroySession(id) {
  sessions.delete(id);
  return { destroyed: true, id };
}

export function pruneExpired() {
  const now = Date.now();
  let removed = 0;
  for (const [id, s] of sessions.entries()) {
    if (s.expiresAt < now) {
      sessions.delete(id);
      removed += 1;
    }
  }
  return { removed };
}

export function listSessionsForUser(userId) {
  const now = Date.now();
  return [...sessions.values()].filter((s) => s.userId === userId && s.expiresAt >= now);
}

export function resetSessionStore() {
  sessions.clear();
}
