// src/lib/patch.js
export function applyPatch(obj, patch) {
  const out = { ...obj };
  for (const [path, value] of Object.entries(patch || {})) {
    const parts = path.split(".");
    let cur = out;
    for (let i = 0; i < parts.length - 1; i++) {
      if (cur[parts[i]] == null || typeof cur[parts[i]] !== "object") cur[parts[i]] = {};
      cur = cur[parts[i]];
    }
    if (value === undefined) delete cur[parts[parts.length - 1]];
    else cur[parts[parts.length - 1]] = value;
  }
  return out;
}

export function createPatch(from, to) {
  const patch = {};
  function walk(prefix, a, b) {
    const keys = new Set([...Object.keys(a || {}), ...Object.keys(b || {})]);
    for (const key of keys) {
      const path = prefix ? `${prefix}.${key}` : key;
      const va = a?.[key];
      const vb = b?.[key];
      if (va === vb) continue;
      if (typeof va === "object" && typeof vb === "object" && !Array.isArray(va) && !Array.isArray(vb)) {
        walk(path, va, vb);
      } else {
        patch[path] = vb;
      }
    }
  }
  walk("", from, to);
  return patch;
}
