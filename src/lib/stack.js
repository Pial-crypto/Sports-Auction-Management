// src/lib/stack.js
export class Stack {
  constructor() { this.items = []; }
  push(item) { this.items.push(item); return this; }
  pop() { return this.items.pop(); }
  peek() { return this.items[this.items.length - 1]; }
  isEmpty() { return this.items.length === 0; }
  size() { return this.items.length; }
  clear() { this.items = []; }
  toArray() { return [...this.items]; }
}
