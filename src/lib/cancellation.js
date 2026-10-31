// src/lib/cancellation.js
export class CancellationToken {
  constructor() {
    this.cancelled = false;
    this.listeners = new Set();
  }
  cancel() {
    if (this.cancelled) return;
    this.cancelled = true;
    this.listeners.forEach((fn) => fn());
  }
  onCancel(fn) {
    if (this.cancelled) { fn(); return () => {}; }
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }
  throwIfCancelled() {
    if (this.cancelled) throw new Error("Operation cancelled");
  }
  get isCancelled() { return this.cancelled; }
}

export function createCancellationToken() { return new CancellationToken(); }

export async function runCancellable(fn, token) {
  token.throwIfCancelled();
  const result = await fn();
  token.throwIfCancelled();
  return result;
}
