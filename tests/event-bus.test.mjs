import { test } from "node:test";
import assert from "node:assert/strict";
import { on, emit, once, clearAll, listenerCount } from "../src/lib/event-bus.js";

test("emit calls handlers", () => {
  clearAll();
  let called = 0;
  on("e", () => { called += 1; });
  emit("e", { x: 1 });
  assert.equal(called, 1);
});

test("once fires once", () => {
  clearAll();
  let count = 0;
  once("o", () => { count += 1; });
  emit("o");
  emit("o");
  assert.equal(count, 1);
});

test("listenerCount", () => {
  clearAll();
  on("l", () => {});
  on("l", () => {});
  assert.equal(listenerCount("l"), 2);
});
