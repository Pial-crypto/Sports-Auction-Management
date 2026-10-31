import { test } from "node:test";
import assert from "node:assert/strict";
import { incrementCounter, setGauge, recordHistogram, getMetricsSnapshot, resetMetrics } from "../src/lib/metrics.js";

test("counter increments", () => {
  resetMetrics();
  incrementCounter("req", { value: 2 });
  const snap = getMetricsSnapshot();
  assert.ok(Object.values(snap.counters)[0] === 2);
});

test("gauge sets", () => {
  resetMetrics();
  setGauge("users", 5);
  const snap = getMetricsSnapshot();
  assert.ok(Object.values(snap.gauges)[0] === 5);
});

test("histogram stats", () => {
  resetMetrics();
  recordHistogram("lat", 10);
  recordHistogram("lat", 20);
  const snap = getMetricsSnapshot();
  const h = Object.values(snap.histograms)[0];
  assert.equal(h.count, 2);
  assert.equal(h.min, 10);
  assert.equal(h.max, 20);
});
