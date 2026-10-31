// src/lib/computed.js
export function computed(getter, deps) {
  let cached = undefined;
  let dirty = true;
  const recompute = () => { cached = getter(); dirty = false; };
  const invalidate = () => { dirty = true; };
  deps?.forEach((dep) => {
    if (typeof dep?.subscribe === "function") dep.subscribe(invalidate);
  });
  return {
    value() { if (dirty) recompute(); return cached; },
    invalidate,
  };
}
