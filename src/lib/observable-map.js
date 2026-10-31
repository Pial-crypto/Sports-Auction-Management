// src/lib/observable-map.js
export function createObservableMap(initial = {}) {
  const map = new Map(Object.entries(initial));
  const listeners = new Set();
  const notify = (change) => listeners.forEach((fn) => fn(change, map));
  return {
    get(key) { return map.get(key); },
    set(key, value) {
      const prev = map.get(key);
      map.set(key, value);
      notify({ type: "set", key, value, prev });
      return this;
    },
    delete(key) {
      const had = map.has(key);
      const prev = map.get(key);
      map.delete(key);
      if (had) notify({ type: "delete", key, prev });
      return had;
    },
    has(key) { return map.has(key); },
    size() { return map.size; },
    keys() { return [...map.keys()]; },
    values() { return [...map.values()]; },
    entries() { return [...map.entries()]; },
    clear() { map.clear(); notify({ type: "clear" }); },
    subscribe(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  };
}
