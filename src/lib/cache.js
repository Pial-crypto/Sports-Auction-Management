// src/lib/cache.js
import { getLogger } from "./logger.js";

const logger = getLogger({ component: "cache" });

export class MemoryCache {
  constructor({ maxSize = 1000, ttlMs = 60_000 } = {}) {
    this.maxSize = maxSize;
    this.ttlMs = ttlMs;
    this.store = new Map();
  }

  _now() { return Date.now(); }

  _evict() {
    if (this.store.size <= this.maxSize) return;
    const oldest = this.store.keys().next().value;
    this.store.delete(oldest);
  }

  get(key) {
    const entry = this.store.get(key);
    if (!entry) return undefined;
    if (entry.expiresAt && entry.expiresAt < this._now()) {
      this.store.delete(key);
      return undefined;
    }
    return entry.value;
  }

  set(key, value, ttlMs) {
    this._evict();
    this.store.set(key, { value, expiresAt: this._now() + (ttlMs || this.ttlMs) });
    return value;
  }

  has(key) {
    return this.get(key) !== undefined;
  }

  delete(key) {
    return this.store.delete(key);
  }

  clear() {
    this.store.clear();
  }

  size() {
    return this.store.size;
  }

  keys() {
    return [...this.store.keys()];
  }
}

export function createCache(options) {
  return new MemoryCache(options);
}

export const defaultCache = new MemoryCache();

export async function getOrSet(cache, key, factory, ttlMs) {
  const cached = cache.get(key);
  if (cached !== undefined) {
    logger.debug("cache.hit", { key });
    return cached;
  }
  logger.debug("cache.miss", { key });
  const value = await factory();
  cache.set(key, value, ttlMs);
  return value;
}
