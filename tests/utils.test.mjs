import { test } from "node:test";
import assert from "node:assert/strict";
import { setFlag, getFlag, isEnabled, resetFlags } from "../src/lib/feature-flags.js";
import { paginate, parsePaginationParams } from "../src/lib/pagination.js";
import { sortBy, uniqueBy } from "../src/lib/sort-utils.js";
import { daysBetween, addDays, isPast } from "../src/lib/date-utils.js";

test("feature flags", () => {
  resetFlags();
  setFlag("x", true);
  assert.equal(getFlag("x"), true);
  assert.equal(isEnabled("x"), true);
  assert.equal(isEnabled("missing", {}), false);
});

test("paginate", () => {
  const r = paginate([1,2,3,4,5], { page: 2, pageSize: 2 });
  assert.deepEqual(r.data, [3,4]);
  assert.equal(r.totalPages, 3);
});

test("parsePaginationParams", () => {
  const p = parsePaginationParams(new URLSearchParams("page=2&pageSize=5"));
  assert.equal(p.page, 2);
  assert.equal(p.pageSize, 5);
});

test("sortBy asc/desc", () => {
  const arr = [{ v: 3 }, { v: 1 }, { v: 2 }];
  assert.deepEqual(sortBy(arr, "v").map((x) => x.v), [1,2,3]);
  assert.deepEqual(sortBy(arr, "v", { direction: "desc" }).map((x) => x.v), [3,2,1]);
});

test("uniqueBy", () => {
  const u = uniqueBy([{ id: 1 }, { id: 1 }, { id: 2 }], "id");
  assert.equal(u.length, 2);
});

test("date utils", () => {
  assert.equal(daysBetween("2025-01-01", "2025-01-11"), 10);
  const d = addDays("2025-01-01", 2);
  assert.equal(d.getDate(), 3);
  assert.equal(isPast("2020-01-01"), true);
});
