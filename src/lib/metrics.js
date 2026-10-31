// src/lib/metrics.js
import { getLogger } from "./logger.js";

const logger = getLogger({ component: "metrics" });

const counters = new Map();
const gauges = new Map();
const histograms = new Map();

export function incrementCounter(name, { labels = {}, value = 1 } = {}) {
  const key = `${name}:${JSON.stringify(labels)}`;
  counters.set(key, (counters.get(key) || 0) + value);
  logger.debug("metric.counter", { name, labels, value, total: counters.get(key) });
  return counters.get(key);
}

export function setGauge(name, value, { labels = {} } = {}) {
  const key = `${name}:${JSON.stringify(labels)}`;
  gauges.set(key, value);
  logger.debug("metric.gauge", { name, labels, value });
  return value;
}

export function recordHistogram(name, value, { labels = {} } = {}) {
  const key = `${name}:${JSON.stringify(labels)}`;
  const arr = histograms.get(key) || [];
  arr.push(value);
  if (arr.length > 1000) arr.shift();
  histograms.set(key, arr);
  return arr.length;
}

export function getMetricsSnapshot() {
  const snapshot = {
    counters: Object.fromEntries(counters),
    gauges: Object.fromEntries(gauges),
    histograms: {},
  };
  for (const [k, v] of histograms.entries()) {
    const sorted = [...v].sort((a, b) => a - b);
    snapshot.histograms[k] = {
      count: v.length,
      min: sorted[0] ?? null,
      max: sorted[sorted.length - 1] ?? null,
      avg: v.length ? v.reduce((s, x) => s + x, 0) / v.length : null,
      p95: sorted.length ? sorted[Math.floor(sorted.length * 0.95)] : null,
    };
  }
  return snapshot;
}

export function resetMetrics() {
  counters.clear();
  gauges.clear();
  histograms.clear();
}

export function timed(name, fn, labels = {}) {
  const start = Date.now();
  try {
    const result = fn();
    if (result && typeof result.then === "function") {
      return result.finally(() => {
        recordHistogram(name, Date.now() - start, { labels });
      });
    }
    recordHistogram(name, Date.now() - start, { labels });
    return result;
  } catch (err) {
    recordHistogram(name, Date.now() - start, { labels: { ...labels, error: true } });
    throw err;
  }
}
