// src/lib/logger-transports.js
export class ConsoleTransport {
  write(entry) {
    const method = entry.level === "error" || entry.level === "fatal" ? "error" : entry.level === "warn" ? "warn" : "log";
    console[method](JSON.stringify(entry));
  }
}

export class MemoryTransport {
  constructor(capacity = 1000) {
    this.capacity = capacity;
    this.entries = [];
  }
  write(entry) {
    this.entries.push(entry);
    if (this.entries.length > this.capacity) this.entries.shift();
  }
  all() { return [...this.entries]; }
  clear() { this.entries = []; }
  filter(level) { return this.entries.filter((e) => e.level === level); }
}

export class MultiTransport {
  constructor(transports = []) { this.transports = transports; }
  write(entry) { for (const t of this.transports) t.write(entry); }
  add(t) { this.transports.push(t); }
}
