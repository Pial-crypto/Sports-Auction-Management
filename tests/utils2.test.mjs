import { test } from "node:test";
import assert from "node:assert/strict";
import { chunk, unique, sumBy, maxBy } from "../src/lib/array-utils.js";
import { pick, omit, get, set, mergeDeep } from "../src/lib/object-utils.js";
import { toCamelCase, toSnakeCase, pluralize, stripHtml } from "../src/lib/string-utils.js";
import { debounce, throttle, sleep } from "../src/lib/async-utils.js";

test("array utils", () => {
  assert.deepEqual(chunk([1,2,3,4], 2), [[1,2],[3,4]]);
  assert.deepEqual(unique([1,1,2]), [1,2]);
  assert.equal(sumBy([{ v: 1 }, { v: 2 }], "v"), 3);
  assert.equal(maxBy([{ v: 1 }, { v: 5 }], "v").v, 5);
});

test("object utils", () => {
  assert.deepEqual(pick({ a: 1, b: 2 }, ["a"]), { a: 1 });
  assert.deepEqual(omit({ a: 1, b: 2 }, ["a"]), { b: 2 });
  const o = {};
  set(o, "a.b.c", 5);
  assert.equal(get(o, "a.b.c"), 5);
  assert.deepEqual(mergeDeep({ a: { b: 1 } }, { a: { c: 2 } }), { a: { b: 1, c: 2 } });
});

test("string utils", () => {
  assert.equal(toCamelCase("hello_world"), "helloWorld");
  assert.equal(toSnakeCase("helloWorld"), "hello_world");
  assert.equal(pluralize(1, "item"), "item");
  assert.equal(pluralize(2, "item"), "items");
  assert.equal(stripHtml("<b>hi</b>"), "hi");
});

test("async utils debounce", async () => {
  let count = 0;
  const d = debounce(() => { count += 1; }, 20);
  d(); d(); d();
  await sleep(40);
  assert.equal(count, 1);
});
