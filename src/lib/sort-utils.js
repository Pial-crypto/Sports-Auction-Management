// src/lib/sort-utils.js
export function sortBy(items, key, { direction = "asc", compare } = {}) {
  const arr = [...(items || [])];
  const dir = direction === "desc" ? -1 : 1;
  arr.sort((a, b) => {
    if (compare) return compare(a, b) * dir;
    const va = a?.[key];
    const vb = b?.[key];
    if (va == null && vb == null) return 0;
    if (va == null) return 1 * dir;
    if (vb == null) return -1 * dir;
    if (typeof va === "number" && typeof vb === "number") return (va - vb) * dir;
    return String(va).localeCompare(String(vb)) * dir;
  });
  return arr;
}

export function multiSort(items, criteria) {
  const arr = [...(items || [])];
  arr.sort((a, b) => {
    for (const { key, direction = "asc" } of criteria || []) {
      const dir = direction === "desc" ? -1 : 1;
      const va = a?.[key];
      const vb = b?.[key];
      if (va === vb) continue;
      if (va == null) return 1 * dir;
      if (vb == null) return -1 * dir;
      if (typeof va === "number" && typeof vb === "number") return (va - vb) * dir;
      const cmp = String(va).localeCompare(String(vb));
      if (cmp !== 0) return cmp * dir;
    }
    return 0;
  });
  return arr;
}

export function uniqueBy(items, key) {
  const seen = new Set();
  const out = [];
  for (const item of items || []) {
    const v = typeof key === "function" ? key(item) : item?.[key];
    if (seen.has(v)) continue;
    seen.add(v);
    out.push(item);
  }
  return out;
}
