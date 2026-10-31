import { test } from "node:test";
import assert from "node:assert/strict";
import { shallowClone, deepCloneSimple } from "../src/lib/clone.js";
import { shallowEqual, deepEqualSimple } from "../src/lib/equality.js";

test("clone", () => {
  const obj = { a: 1, b: { c: 2 } };
  const clone = deepCloneSimple(obj);
  clone.b.c = 9;
  assert.equal(obj.b.c, 2);
  const arr = [1,2,3];
  assert.deepEqual(shallowClone(arr), arr);
});

test("equality", () => {
  assert.equal(shallowEqual({ a: 1 }, { a: 1 }), true);
  assert.equal(shallowEqual({ a: 1 }, { a: 2 }), false);
  assert.equal(deepEqualSimple({ a: { b: 1 } }, { a: { b: 1 } }), true);
});
