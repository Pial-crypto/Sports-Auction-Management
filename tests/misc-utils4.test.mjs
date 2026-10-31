import { test } from "node:test";
import assert from "node:assert/strict";
import { isUrl, isStrongPassword, isSlug } from "../src/lib/validators-extra.js";
import { average, median, gcd, lcm, factorial } from "../src/lib/math-utils.js";
import { sha256, randomToken, timingSafeEqual } from "../src/lib/crypto-utils.js";
import { joinPath, getExtension, normalizeSlashes } from "../src/lib/path-utils.js";

test("validators extra", () => {
  assert.equal(isUrl("https://example.com"), true);
  assert.equal(isUrl("ftp://x"), false);
  assert.equal(isStrongPassword("Abcdef1!"), true);
  assert.equal(isSlug("hello-world"), true);
});

test("math utils", () => {
  assert.equal(average([1,2,3]), 2);
  assert.equal(median([1,2,3,4]), 2.5);
  assert.equal(gcd(12, 8), 4);
  assert.equal(lcm(4, 6), 12);
  assert.equal(factorial(5), 120);
});

test("crypto utils", () => {
  assert.equal(sha256("abc").length, 64);
  assert.equal(randomToken(8).length, 16);
  assert.equal(timingSafeEqual("a", "a"), true);
  assert.equal(timingSafeEqual("a", "b"), false);
});

test("path utils", () => {
  assert.equal(joinPath("a", "b", "c"), "a/b/c");
  assert.equal(getExtension("file.TXT"), "txt");
  assert.equal(normalizeSlashes("a\\b\\c"), "a/b/c");
});
