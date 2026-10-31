// src/lib/queue.js
export class InMemoryQueue {
  constructor({ concurrency = 1 } = {}) {
    this.concurrency = concurrency;
    this.items = [];
    this.running = 0;
    this.processors = [];
  }

  enqueue(item) {
    this.items.push(item);
    this._drain();
    return this.items.length;
  }

  register(processor) {
    this.processors.push(processor);
  }

  async _drain() {
    while (this.running < this.concurrency && this.items.length > 0) {
      const item = this.items.shift();
      this.running += 1;
      try {
        for (const p of this.processors) await p(item);
      } catch (err) {
        console.error("queue processor error", err);
      } finally {
        this.running -= 1;
        this._drain();
      }
    }
  }

  size() { return this.items.length; }
  isIdle() { return this.items.length === 0 && this.running === 0; }
}
