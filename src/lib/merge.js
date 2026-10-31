// src/lib/merge.js
export function mergeObjects(...sources) {
  const out = {};
  for (const src of sources) {
    if (!src || typeof src !== "object") continue;
    for (const key of Object.keys(src)) {
      const val = src[key];
      if (val && typeof val === "object" && !Array.isArray(val) && out[key] && typeof out[key] === "object") {
        out[key] = mergeObjects(out[key], val);
      } else {
        out[key] = val;
      }
    }
  }
  return out;
}

export function mergeArraysByKey(primary, secondary, key) {
  const map = new Map(primary.map((x) => [x[key], x]));
  for (const item of secondary) {
    const existing = map.get(item[key]);
    map.set(item[key], existing ? { ...existing, ...item } : item);
  }
  return [...map.values()];
}
