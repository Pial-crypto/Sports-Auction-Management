import { test } from "node:test";
import assert from "node:assert/strict";
import { Errors, fromHttpStatus } from "../src/lib/error-factory.js";
import { ok, notFound, paginatedResponse } from "../src/lib/api-response.js";
import { presets, combine } from "../src/lib/validator-presets.js";

test("error factory", () => {
  const e = Errors.notFound("User", "1");
  assert.equal(e.status, 404);
  const e2 = fromHttpStatus(401, "no");
  assert.equal(e2.status, 401);
});

test("api response", () => {
  assert.equal(ok({ x: 1 }).status, 200);
  assert.equal(notFound().status, 404);
  assert.equal(paginatedResponse([1,2], { page: 1, pageSize: 2, total: 2 }).status, 200);
});

test("validator presets", () => {
  const v = combine(presets.required(), presets.minLength(3));
  assert.equal(v("ab"), "Min length 3");
  assert.equal(v("abcd"), true);
  assert.equal(presets.email()("bad"), "Invalid email");
});
