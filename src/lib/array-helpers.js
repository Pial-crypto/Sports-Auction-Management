// src/lib/array-helpers.js
export function first(arr) { return arr?.[0]; }
export function last(arr) { return arr?.[arr.length - 1]; }
export function nth(arr, n) { return arr?.[n]; }
export function compact(arr) { return (arr || []).filter(Boolean); }
export function without(arr, ...values) {
  const set = new Set(values);
  return (arr || []).filter((x) => !set.has(x));
}
export function zip(a, b) {
  const len = Math.min(a?.length || 0, b?.length || 0);
  const out = [];
  for (let i = 0; i < len; i++) out.push([a[i], b[i]]);
  return out;
}
export function unzip(pairs) {
  const a = [], b = [];
  for (const [x, y] of pairs || []) { a.push(x); b.push(y); }
  return [a, b];
}
export function rangeArray(start, end, step = 1) {
  const out = [];
  if (step > 0) for (let i = start; i < end; i += step) out.push(i);
  else for (let i = start; i > end; i += step) out.push(i);
  return out;
}
