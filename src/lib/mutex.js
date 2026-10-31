// src/lib/mutex.js
export class Mutex {
  constructor() {
    this.locked = false;
    this.queue = [];
  }
  async acquire() {
    if (!this.locked) {
      this.locked = true;
      return () => this.release();
    }
    return new Promise((resolve) => {
      this.queue.push(() => {
        this.locked = true;
        resolve(() => this.release());
      });
    });
  }
  release() {
    if (this.queue.length > 0) {
      const next = this.queue.shift();
      next();
    } else {
      this.locked = false;
    }
  }
  async runExclusive(fn) {
    const release = await this.acquire();
    try { return await fn(); }
    finally { release(); }
  }
}
export function createMutex() { return new Mutex(); }
