// src/lib/misc-helpers.js
export function noop() {}
export function identity(x) { return x; }
export function constant(x) { return () => x; }
export function times(n, fn) {
  const out = [];
  for (let i = 0; i < n; i++) out.push(fn(i));
  return out;
}
export function range(n) { return Array.from({ length: n }, (_, i) => i); }
export function uniqueId(prefix = "id") { return `${prefix}_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`; }
export function clamp(value, min, max) { return Math.min(Math.max(value, min), max); }
export function inRange(value, min, max) { return value >= min && value <= max; }
export function coalesce(...values) { for (const v of values) if (v != null) return v; return null; }
export function defaultTo(value, defaultValue) { return value == null ? defaultValue : value; }
