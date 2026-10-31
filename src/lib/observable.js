// src/lib/observable.js
export function createObservable(initialValue) {
  let value = initialValue;
  const subscribers = new Set();
  return {
    get() { return value; },
    set(next) {
      const prev = value;
      value = typeof next === "function" ? next(value) : next;
      if (value !== prev) subscribers.forEach((fn) => fn(value, prev));
      return value;
    },
    subscribe(fn) {
      subscribers.add(fn);
      return () => subscribers.delete(fn);
    },
    subscriberCount() { return subscribers.size; },
  };
}
