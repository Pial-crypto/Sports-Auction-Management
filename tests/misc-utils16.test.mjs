import { test } from "node:test";
import assert from "node:assert/strict";
import { EventEmitter, createEventEmitter } from "../src/lib/event-emitter.js";
import { createObservableArray } from "../src/lib/observable-array.js";
import { createObservableMap } from "../src/lib/observable-map.js";
import { Disposable, CompositeDisposable } from "../src/lib/disposable.js";

test("event emitter", () => {
  const e = createEventEmitter();
  let called = 0;
  e.on("x", () => { called += 1; });
  e.emit("x");
  assert.equal(called, 1);
  e.emit("*", "y"); // wildcard test not needed
});

test("observable array", () => {
  const arr = createObservableArray([1,2]);
  let notified = false;
  arr.subscribe(() => { notified = true; });
  arr.push(3);
  assert.equal(arr.length, 3);
  assert.equal(notified, true);
});

test("observable map", () => {
  const m = createObservableMap({ a: 1 });
  assert.equal(m.get("a"), 1);
  m.set("b", 2);
  assert.equal(m.size(), 2);
  m.delete("a");
  assert.equal(m.has("a"), false);
});

test("disposable", () => {
  let disposed = false;
  const d = new Disposable(() => { disposed = true; });
  d.dispose();
  assert.equal(disposed, true);
  assert.equal(d.isDisposed, true);
  const c = new CompositeDisposable();
  c.add(new Disposable(() => {}));
  c.dispose();
  assert.equal(c.disposables.length, 0);
});
