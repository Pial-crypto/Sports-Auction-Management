import { test } from "node:test";
import assert from "node:assert/strict";
import { diffObjects, hasChanges } from "../src/lib/diff.js";
import { mergeObjects, mergeArraysByKey } from "../src/lib/merge.js";
import { applyPatch, createPatch } from "../src/lib/patch.js";
import { compare, sortByKey } from "../src/lib/compare.js";

test("diff", () => {
  const d = diffObjects({ a: 1, b: { c: 2 } }, { a: 2, b: { c: 3 } });
  assert.ok(d.a);
  assert.ok(d.b.c);
  assert.equal(hasChanges({ a: 1 }, { a: 1 }), false);
});

test("merge", () => {
  assert.deepEqual(mergeObjects({ a: 1 }, { b: 2 }), { a: 1, b: 2 });
  const merged = mergeArraysByKey([{ id: 1, v: 1 }], [{ id: 1, v: 2 }, { id: 2, v: 3 }], "id");
  assert.equal(merged.length, 2);
  assert.equal(merged.find((x) => x.id === 1).v, 2);
});

test("patch", () => {
  const p = createPatch({ a: 1 }, { a: 2, b: 3 });
  const out = applyPatch({ a: 1 }, p);
  assert.deepEqual(out, { a: 2, b: 3 });
});

test("compare", () => {
  assert.equal(compare(1, 2), -1);
  const sorted = sortByKey([{ v: 3 }, { v: 1 }], "v");
  assert.equal(sorted[0].v, 1);
});
