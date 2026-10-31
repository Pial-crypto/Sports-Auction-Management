// src/lib/comparator.js
export function compareAsc(a, b) {
  if (a === b) return 0;
  if (a == null) return -1;
  if (b == null) return 1;
  if (typeof a === "number" && typeof b === "number") return a - b;
  return String(a).localeCompare(String(b));
}

export function compareDesc(a, b) { return compareAsc(b, a); }

export function compareBy(key, direction = "asc") {
  const cmp = direction === "desc" ? compareDesc : compareAsc;
  return (a, b) => cmp(a?.[key], b?.[key]);
}

export function compareMultiple(criteria) {
  return (a, b) => {
    for (const { key, direction = "asc" } of criteria) {
      const cmp = direction === "desc" ? compareDesc : compareAsc;
      const r = cmp(a?.[key], b?.[key]);
      if (r !== 0) return r;
    }
    return 0;
  };
}
