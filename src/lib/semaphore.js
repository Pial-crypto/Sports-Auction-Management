// src/lib/semaphore.js
export class Semaphore {
  constructor(max) {
    this.max = max;
    this.current = 0;
    this.queue = [];
  }
  async acquire() {
    if (this.current < this.max) {
      this.current += 1;
      return () => this.release();
    }
    return new Promise((resolve) => {
      this.queue.push(() => {
        this.current += 1;
        resolve(() => this.release());
      });
    });
  }
  release() {
    this.current -= 1;
    if (this.queue.length > 0) {
      const next = this.queue.shift();
      next();
    }
  }
  async runExclusive(fn) {
    const release = await this.acquire();
    try { return await fn(); }
    finally { release(); }
  }
}
export function createSemaphore(max) { return new Semaphore(max); }
