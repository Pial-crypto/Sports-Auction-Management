// src/lib/search.js
export function searchItems(items, query, { fields = [], caseSensitive = false } = {}) {
  if (!query) return [...(items || [])];
  const q = caseSensitive ? String(query) : String(query).toLowerCase();
  return (items || []).filter((item) => {
    const haystack = (fields.length ? fields : Object.keys(item || {}))
      .map((f) => item?.[f])
      .filter((v) => v != null)
      .join(" ");
    const target = caseSensitive ? haystack : haystack.toLowerCase();
    return target.includes(q);
  });
}

export function filterBy(items, predicate) {
  return (items || []).filter(predicate);
}

export function groupBy(items, key) {
  const map = {};
  for (const item of items || []) {
    const k = typeof key === "function" ? key(item) : item?.[key];
    if (!map[k]) map[k] = [];
    map[k].push(item);
  }
  return map;
}

export function indexBy(items, key) {
  const map = {};
  for (const item of items || []) {
    const k = typeof key === "function" ? key(item) : item?.[key];
    map[k] = item;
  }
  return map;
}
