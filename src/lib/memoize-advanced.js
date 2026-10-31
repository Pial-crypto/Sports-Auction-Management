// src/lib/memoize-advanced.js
export function memoizeWithStats(fn, { keyFn = (...a) => JSON.stringify(a), maxSize = 100 } = {}) {
  const cache = new Map();
  const stats = { hits: 0, misses: 0, evictions: 0 };
  return Object.assign(
    (...args) => {
      const key = keyFn(...args);
      if (cache.has(key)) {
        stats.hits += 1;
        const v = cache.get(key);
        cache.delete(key);
        cache.set(key, v);
        return v;
      }
      stats.misses += 1;
      const result = fn(...args);
      cache.set(key, result);
      if (cache.size > maxSize) {
        const oldest = cache.keys().next().value;
        cache.delete(oldest);
        stats.evictions += 1;
      }
      return result;
    },
    { stats, clear: () => cache.clear() }
  );
}
