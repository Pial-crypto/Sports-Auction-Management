// src/lib/collection-utils.js
export function toMap(items, keyFn, valueFn) {
  const map = new Map();
  for (const item of items || []) {
    const key = typeof keyFn === "function" ? keyFn(item) : item?.[keyFn];
    const value = valueFn ? valueFn(item) : item;
    map.set(key, value);
  }
  return map;
}

export function toSet(items) { return new Set(items || []); }

export function countBy(items, keyFn) {
  const map = new Map();
  for (const item of items || []) {
    const key = typeof keyFn === "function" ? keyFn(item) : item?.[keyFn];
    map.set(key, (map.get(key) || 0) + 1);
  }
  return Object.fromEntries(map);
}

export function sumByCollection(items, valueFn) {
  return (items || []).reduce((s, item) => s + (typeof valueFn === "function" ? valueFn(item) : Number(item?.[valueFn] || 0)), 0);
}

export function findBy(items, predicate) {
  return (items || []).find(predicate);
}

export function filterByCollection(items, predicate) {
  return (items || []).filter(predicate);
}

export function mapBy(items, fn) {
  return (items || []).map(fn);
}

export function reduceBy(items, fn, initial) {
  return (items || []).reduce(fn, initial);
}

export function partition(items, predicate) {
  const truthy = [];
  const falsy = [];
  for (const item of items || []) {
    (predicate(item) ? truthy : falsy).push(item);
  }
  return [truthy, falsy];
}
