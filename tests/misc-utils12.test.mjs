import { test } from "node:test";
import assert from "node:assert/strict";
import { isPlainObject, isPromise, isNullish } from "../src/lib/type-guards.js";
import { toMap, countBy, partition } from "../src/lib/collection-utils.js";
import { getPath, setPath, hasPath, deletePath } from "../src/lib/object-path.js";

test("type guards", () => {
  assert.equal(isPlainObject({}), true);
  assert.equal(isPlainObject([]), false);
  assert.equal(isPromise(Promise.resolve()), true);
  assert.equal(isNullish(null), true);
  assert.equal(isNullish(0), false);
});

test("collection utils", () => {
  const m = toMap([{ id: 1 }, { id: 2 }], "id");
  assert.equal(m.get(2).id, 2);
  assert.deepEqual(countBy(["a","b","a"], (x) => x), { a: 2, b: 1 });
  const [t, f] = partition([1,2,3], (x) => x > 1);
  assert.equal(t.length, 2);
  assert.equal(f.length, 1);
});

test("object path", () => {
  const o = {};
  setPath(o, "a.b.c", 5);
  assert.equal(getPath(o, "a.b.c"), 5);
  assert.equal(hasPath(o, "a.b.c"), true);
  deletePath(o, "a.b.c");
  assert.equal(hasPath(o, "a.b.c"), false);
});
