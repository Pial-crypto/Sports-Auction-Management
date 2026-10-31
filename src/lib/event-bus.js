// src/lib/event-bus.js
const listeners = new Map();

export function on(event, handler) {
  if (!listeners.has(event)) listeners.set(event, new Set());
  listeners.get(event).add(handler);
  return () => off(event, handler);
}

export function off(event, handler) {
  const set = listeners.get(event);
  if (set) set.delete(handler);
}

export function emit(event, payload) {
  const set = listeners.get(event);
  if (!set) return;
  for (const handler of [...set]) {
    try { handler(payload); } catch (err) { console.error("event handler error", err); }
  }
}

export function once(event, handler) {
  const wrapper = (payload) => {
    off(event, wrapper);
    handler(payload);
  };
  return on(event, wrapper);
}

export function clearAll() {
  listeners.clear();
}

export function listenerCount(event) {
  return listeners.get(event)?.size || 0;
}
