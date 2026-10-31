import { test } from "node:test";
import assert from "node:assert/strict";
import { createDateRange, isDateInRange } from "../src/lib/date-range.js";
import { createTimeWindow, bucketByTime } from "../src/lib/time-window.js";
import { createScheduler } from "../src/lib/scheduler.js";
import { exponentialBackoff } from "../src/lib/backoff.js";

test("date range", () => {
  const r = createDateRange("2025-01-01", "2025-01-03");
  assert.equal(r.contains("2025-01-02"), true);
  assert.equal(r.days(), 2);
  assert.equal(r.toArray().length, 3);
});

test("time window", () => {
  const w = createTimeWindow({ sizeMs: 1000 });
  w.add(1500, "a");
  const wins = w.getWindows();
  assert.equal(wins.length, 1);
  assert.deepEqual(wins[0].values, ["a"]);
});

test("scheduler", async () => {
  const s = createScheduler();
  let ran = false;
  s.schedule({ delay: 10, run: () => { ran = true; } });
  await new Promise((r) => setTimeout(r, 100));
  assert.equal(ran, true);
  s.stop();
});

test("backoff", () => {
  const d = exponentialBackoff(2, { base: 100, jitter: false });
  assert.equal(d, 400);
});
