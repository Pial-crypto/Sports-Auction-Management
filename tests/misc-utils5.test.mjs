import { test } from "node:test";
import assert from "node:assert/strict";
import { QueryBuilder } from "../src/lib/query-builder.js";
import { success, paginated, errorResponse } from "../src/lib/response-helpers.js";
import { RequestContext } from "../src/lib/request-context.js";
import { stripTags, sanitizeFilename, normalizeWhitespace } from "../src/lib/sanitizer.js";

test("query builder", () => {
  const q = new QueryBuilder().where("status", "active").range("age", 18, 30).page(2).limit(5).build();
  assert.equal(q.filters.status, "active");
  assert.equal(q.page, 2);
  assert.equal(q.limit, 5);
});

test("response helpers", () => {
  assert.equal(success({ x: 1 }).status, 200);
  assert.equal(errorResponse("E", "msg", 400).status, 400);
  assert.equal(paginated([1], { page: 1, pageSize: 10, total: 1, totalPages: 1 }).body.data.items.length, 1);
});

test("request context", () => {
  const ctx = new RequestContext({ method: "POST", url: "/x", headers: { get: () => "cid-1" } });
  ctx.setUser({ id: "u1" }).set("foo", "bar");
  assert.equal(ctx.correlationId, "cid-1");
  assert.equal(ctx.get("foo"), "bar");
  assert.equal(ctx.toJSON().userId, "u1");
});

test("sanitizer", () => {
  assert.equal(stripTags("<b>hi</b>"), "hi");
  assert.equal(sanitizeFilename("a b/c.txt"), "a_b_c.txt");
  assert.equal(normalizeWhitespace("a  \n b"), "a b");
});
