// src/lib/time-utils.js
export function msToSeconds(ms) { return Math.floor(ms / 1000); }
export function msToMinutes(ms) { return Math.floor(ms / 60000); }
export function msToHours(ms) { return Math.floor(ms / 3600000); }

export function secondsToMs(s) { return Number(s) * 1000; }
export function minutesToMs(m) { return Number(m) * 60000; }
export function hoursToMs(h) { return Number(h) * 3600000; }

export function formatDuration(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const h = Math.floor(totalSeconds / 3600);
  const m = Math.floor((totalSeconds % 3600) / 60);
  const s = totalSeconds % 60;
  if (h > 0) return `${h}h ${m}m ${s}s`;
  if (m > 0) return `${m}m ${s}s`;
  return `${s}s`;
}

export function nowMs() { return Date.now(); }
export function nowIso() { return new Date().toISOString(); }

export function isExpired(timestamp, ttlMs) {
  return Date.now() - Number(timestamp) > Number(ttlMs);
}
