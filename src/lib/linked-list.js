// src/lib/linked-list.js
class Node {
  constructor(value) { this.value = value; this.next = null; }
}

export class LinkedList {
  constructor() { this.head = null; this.tail = null; this.length = 0; }

  append(value) {
    const node = new Node(value);
    if (!this.head) { this.head = node; this.tail = node; }
    else { this.tail.next = node; this.tail = node; }
    this.length += 1;
    return this;
  }

  prepend(value) {
    const node = new Node(value);
    if (!this.head) { this.head = node; this.tail = node; }
    else { node.next = this.head; this.head = node; }
    this.length += 1;
    return this;
  }

  remove(value) {
    if (!this.head) return false;
    if (this.head.value === value) {
      this.head = this.head.next;
      if (!this.head) this.tail = null;
      this.length -= 1;
      return true;
    }
    let cur = this.head;
    while (cur.next && cur.next.value !== value) cur = cur.next;
    if (cur.next) {
      if (cur.next === this.tail) this.tail = cur;
      cur.next = cur.next.next;
      this.length -= 1;
      return true;
    }
    return false;
  }

  contains(value) {
    let cur = this.head;
    while (cur) { if (cur.value === value) return true; cur = cur.next; }
    return false;
  }

  toArray() {
    const out = [];
    let cur = this.head;
    while (cur) { out.push(cur.value); cur = cur.next; }
    return out;
  }
}
