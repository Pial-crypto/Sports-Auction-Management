import { test } from "node:test";
import assert from "node:assert/strict";
import { validate, isEmail, sanitizeString, clamp, coerceNumber } from "../src/lib/validation.js";

test("validation: required email", () => {
  const r = validate({ email: "bad" }, [{ field: "email", check: "email", message: "invalid email" }]);
  assert.equal(r.valid, false);
  assert.equal(r.errors.length, 1);
});

test("validation: valid email", () => {
  const r = validate({ email: "a@b.com" }, [{ field: "email", check: "email" }]);
  assert.equal(r.valid, true);
});

test("sanitizeString trims and strips control chars", () => {
  assert.equal(sanitizeString("  hi\x00  "), "hi");
});

test("clamp", () => {
  assert.equal(clamp(5, 0, 10), 5);
  assert.equal(clamp(15, 0, 10), 10);
  assert.equal(clamp(-5, 0, 10), 0);
});

test("coerceNumber", () => {
  assert.equal(coerceNumber("42"), 42);
  assert.equal(coerceNumber("nope", 7), 7);
});
