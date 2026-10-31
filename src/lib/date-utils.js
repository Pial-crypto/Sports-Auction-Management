// src/lib/date-utils.js
export function parseDate(value) {
  if (!value) return null;
  const d = value instanceof Date ? value : new Date(value);
  return Number.isNaN(d.getTime()) ? null : d;
}

export function formatDate(value, { locale = "en-US", options } = {}) {
  const d = parseDate(value);
  if (!d) return "";
  return d.toLocaleDateString(locale, options || { year: "numeric", month: "short", day: "numeric" });
}

export function formatDateTime(value, { locale = "en-US" } = {}) {
  const d = parseDate(value);
  if (!d) return "";
  return d.toLocaleString(locale);
}

export function daysBetween(a, b) {
  const da = parseDate(a);
  const db = parseDate(b);
  if (!da || !db) return null;
  return Math.round((db.getTime() - da.getTime()) / (1000 * 60 * 60 * 24));
}

export function addDays(value, days) {
  const d = parseDate(value);
  if (!d) return null;
  const out = new Date(d);
  out.setDate(out.getDate() + Number(days || 0));
  return out;
}

export function isPast(value, now = new Date()) {
  const d = parseDate(value);
  if (!d) return false;
  return d.getTime() < now.getTime();
}

export function isFuture(value, now = new Date()) {
  const d = parseDate(value);
  if (!d) return false;
  return d.getTime() > now.getTime();
}

export function startOfDay(value) {
  const d = parseDate(value) || new Date();
  const out = new Date(d);
  out.setHours(0, 0, 0, 0);
  return out;
}

export function endOfDay(value) {
  const d = parseDate(value) || new Date();
  const out = new Date(d);
  out.setHours(23, 59, 59, 999);
  return out;
}
