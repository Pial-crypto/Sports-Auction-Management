// src/lib/time-window.js
export function createTimeWindow({ sizeMs, slideMs } = {}) {
  const windows = [];
  return {
    add(timestamp, value) {
      const t = Number(timestamp);
      const bucket = Math.floor(t / sizeMs) * sizeMs;
      let w = windows.find((x) => x.start === bucket);
      if (!w) { w = { start: bucket, end: bucket + sizeMs, values: [] }; windows.push(w); }
      w.values.push(value);
      return w;
    },
    getWindows() { return [...windows].sort((a, b) => a.start - b.start); },
    prune(olderThan) {
      const cutoff = Number(olderThan);
      for (let i = windows.length - 1; i >= 0; i--) {
        if (windows[i].end < cutoff) windows.splice(i, 1);
      }
    },
  };
}

export function bucketByTime(items, { sizeMs, timeFn = (x) => x.timestamp, valueFn = (x) => x } = {}) {
  const map = new Map();
  for (const item of items || []) {
    const t = Number(timeFn(item));
    const bucket = Math.floor(t / sizeMs) * sizeMs;
    if (!map.has(bucket)) map.set(bucket, []);
    map.get(bucket).push(valueFn(item));
  }
  return map;
}
