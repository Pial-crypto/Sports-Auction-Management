import { test } from "node:test";
import assert from "node:assert/strict";
import { toBase64, fromBase64, urlEncode } from "../src/lib/encoding.js";
import { simpleHash, djb2 } from "../src/lib/hash.js";
import { uuidv4, shortId, nanoid } from "../src/lib/uuid.js";
import { randomChoice, randomShuffle } from "../src/lib/random.js";

test("encoding", () => {
  assert.equal(fromBase64(toBase64("hello")), "hello");
  assert.equal(urlEncode("a b"), "a%20b");
});

test("hash", () => {
  assert.equal(typeof simpleHash("abc"), "number");
  assert.equal(typeof djb2("abc"), "number");
});

test("uuid", () => {
  assert.equal(uuidv4().split("-").length, 5);
  assert.equal(shortId(6).length, 6);
  assert.equal(nanoid(10).length, 10);
});

test("random", () => {
  assert.ok(randomChoice([1,2,3]) !== undefined);
  const shuffled = randomShuffle([1,2,3]);
  assert.equal(shuffled.length, 3);
});
