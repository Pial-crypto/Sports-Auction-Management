// src/lib/diff.js
export function diffObjects(a, b) {
  const changes = {};
  const keys = new Set([...Object.keys(a || {}), ...Object.keys(b || {})]);
  for (const key of keys) {
    const va = a?.[key];
    const vb = b?.[key];
    if (va === vb) continue;
    if (typeof va === "object" && typeof vb === "object" && !Array.isArray(va) && !Array.isArray(vb)) {
      const nested = diffObjects(va, vb);
      if (Object.keys(nested).length) changes[key] = nested;
    } else {
      changes[key] = { from: va, to: vb };
    }
  }
  return changes;
}

export function hasChanges(a, b) {
  return Object.keys(diffObjects(a, b)).length > 0;
}
