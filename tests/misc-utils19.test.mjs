import { test } from "node:test";
import assert from "node:assert/strict";
import { xor, implies } from "../src/lib/boolean-utils.js";
import { compareBy } from "../src/lib/comparator.js";
import { range, take } from "../src/lib/iterator.js";
import { compose, pipe, curry } from "../src/lib/functional.js";

test("boolean utils", () => {
  assert.equal(xor(true, false), true);
  assert.equal(xor(true, true), false);
  assert.equal(implies(true, false), false);
});

test("comparator", () => {
  const cmp = compareBy("v");
  assert.equal(cmp({ v: 1 }, { v: 2 }), -1);
});

test("iterator", () => {
  assert.deepEqual([...take(range(0, 10), 3)], [0,1,2]);
});

test("functional", () => {
  const inc = (x) => x + 1;
  const dbl = (x) => x * 2;
  assert.equal(pipe(inc, dbl)(3), 8);
  assert.equal(compose(inc, dbl)(3), 7);
  const add = curry((a, b) => a + b);
  assert.equal(add(2)(3), 5);
});
