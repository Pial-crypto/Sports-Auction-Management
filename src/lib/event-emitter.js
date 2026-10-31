// src/lib/event-emitter.js
export class EventEmitter {
  constructor() { this.listeners = new Map(); }
  on(event, fn) {
    if (!this.listeners.has(event)) this.listeners.set(event, new Set());
    this.listeners.get(event).add(fn);
    return () => this.off(event, fn);
  }
  off(event, fn) {
    const set = this.listeners.get(event);
    if (set) set.delete(fn);
  }
  emit(event, ...args) {
    const set = this.listeners.get(event);
    if (set) for (const fn of [...set]) fn(...args);
    const wildcard = this.listeners.get("*");
    if (wildcard) for (const fn of [...wildcard]) fn(event, ...args);
  }
  once(event, fn) {
    const wrapper = (...args) => { this.off(event, wrapper); fn(...args); };
    this.on(event, wrapper);
  }
  removeAllListeners(event) {
    if (event) this.listeners.delete(event);
    else this.listeners.clear();
  }
  listenerCount(event) { return this.listeners.get(event)?.size || 0; }
}
export function createEventEmitter() { return new EventEmitter(); }
