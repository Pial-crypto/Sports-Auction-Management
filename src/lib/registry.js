// src/lib/registry.js
export class Registry {
  constructor() { this.items = new Map(); }
  register(key, value) { this.items.set(key, value); return this; }
  get(key) { return this.items.get(key); }
  has(key) { return this.items.has(key); }
  unregister(key) { return this.items.delete(key); }
  keys() { return [...this.items.keys()]; }
  values() { return [...this.items.values()]; }
  entries() { return [...this.items.entries()]; }
  size() { return this.items.size; }
  clear() { this.items.clear(); }
}
export function createRegistry() { return new Registry(); }
