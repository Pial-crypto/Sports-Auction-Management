// src/lib/cache-strategies.js
export function createTTLCache({ ttlMs = 60000, maxSize = 500 } = {}) {
  const store = new Map();
  function evict() {
    if (store.size <= maxSize) return;
    const oldest = store.keys().next().value;
    store.delete(oldest);
  }
  return {
    get(key) {
      const e = store.get(key);
      if (!e) return undefined;
      if (Date.now() > e.expires) { store.delete(key); return undefined; }
      return e.value;
    },
    set(key, value, ttl) {
      evict();
      store.set(key, { value, expires: Date.now() + (ttl || ttlMs) });
    },
    invalidate(key) { store.delete(key); },
    clear() { store.clear(); },
    size() { return store.size; },
  };
}

export function memoize(fn, { keyFn = (...args) => JSON.stringify(args), ttlMs } = {}) {
  const cache = createTTLCache({ ttlMs: ttlMs || 60000 });
  return (...args) => {
    const key = keyFn(...args);
    const cached = cache.get(key);
    if (cached !== undefined) return cached;
    const result = fn(...args);
    cache.set(key, result);
    return result;
  };
}

export async function memoizeAsync(fn, { keyFn = (...args) => JSON.stringify(args), ttlMs } = {}) {
  const cache = createTTLCache({ ttlMs: ttlMs || 60000 });
  return async (...args) => {
    const key = keyFn(...args);
    const cached = cache.get(key);
    if (cached !== undefined) return cached;
    const result = await fn(...args);
    cache.set(key, result);
    return result;
  };
}
