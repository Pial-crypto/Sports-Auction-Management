import { test } from "node:test";
import assert from "node:assert/strict";
import { LRUCache } from "../src/lib/lru-cache.js";
import { Stack } from "../src/lib/stack.js";
import { LinkedList } from "../src/lib/linked-list.js";
import { buildTree, flattenTree } from "../src/lib/tree-utils.js";

test("lru cache evicts", () => {
  const c = new LRUCache(2);
  c.set("a", 1); c.set("b", 2); c.set("c", 3);
  assert.equal(c.get("a"), undefined);
  assert.equal(c.get("c"), 3);
});

test("stack", () => {
  const s = new Stack();
  s.push(1).push(2);
  assert.equal(s.pop(), 2);
  assert.equal(s.peek(), 1);
});

test("linked list", () => {
  const l = new LinkedList();
  l.append(1).append(2).prepend(0);
  assert.deepEqual(l.toArray(), [0,1,2]);
  assert.equal(l.remove(1), true);
  assert.equal(l.contains(2), true);
});

test("tree utils", () => {
  const items = [{ id: 1, parentId: null }, { id: 2, parentId: 1 }, { id: 3, parentId: 1 }];
  const tree = buildTree(items);
  assert.equal(tree.length, 1);
  assert.equal(tree[0].children.length, 2);
  assert.equal(flattenTree(tree).length, 3);
});
