import { test } from "node:test";
import assert from "node:assert/strict";
import { SPORTS, USER_ROLES, HTTP_STATUS } from "../src/lib/constants.js";
import { formatCurrency, slugify, titleCase, truncate } from "../src/lib/formatters.js";

test("constants", () => {
  assert.ok(SPORTS.includes("cricket"));
  assert.equal(USER_ROLES.ADMIN, "admin");
  assert.equal(HTTP_STATUS.OK, 200);
});

test("formatters", () => {
  assert.equal(slugify("Hello World!"), "hello-world");
  assert.equal(titleCase("sports auction"), "Sports Auction");
  assert.equal(truncate("abcdefghij", 5), "ab...");
  assert.ok(formatCurrency(1234.5, { currency: "USD" }).includes("1,234"));
});
