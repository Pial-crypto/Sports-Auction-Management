import { test } from "node:test";
import assert from "node:assert/strict";
import { pipeline, createPipeline } from "../src/lib/pipeline.js";
import { createSelector } from "../src/lib/selector.js";
import { createStore } from "../src/lib/observable-store.js";

test("pipeline", () => {
  const fn = pipeline((x) => x + 1, (x) => x * 2);
  assert.equal(fn(3), 8);
});

test("createPipeline", () => {
  const p = createPipeline().use((x) => x + 1).use((x) => x * 2);
  assert.equal(p.run(3), 8);
});

test("createSelector", () => {
  const sel = createSelector([(s) => s.a, (s) => s.b], (a, b) => a + b);
  assert.equal(sel({ a: 1, b: 2 }), 3);
  assert.equal(sel({ a: 1, b: 2 }), 3);
});

test("store", () => {
  const store = createStore({ count: 0 });
  store.setState({ count: 5 });
  assert.equal(store.getState().count, 5);
});
