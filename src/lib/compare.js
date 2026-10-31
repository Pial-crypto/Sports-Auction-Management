// src/lib/compare.js
export function compare(a, b) {
  if (a === b) return 0;
  if (a == null) return -1;
  if (b == null) return 1;
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b));
}

export function sortByKey(arr, key, direction = "asc") {
  const dir = direction === "desc" ? -1 : 1;
  return [...(arr || [])].sort((a, b) => compare(a?.[key], b?.[key]) * dir);
}

export function equals(a, b) {
  return JSON.stringify(a) === JSON.stringify(b);
}

export function minOf(arr) {
  return arr?.reduce((m, x) => (m === undefined || x < m ? x : m), undefined);
}

export function maxOf(arr) {
  return arr?.reduce((m, x) => (m === undefined || x > m ? x : m), undefined);
}
