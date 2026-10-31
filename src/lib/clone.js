// src/lib/clone.js
export function shallowClone(value) {
  if (value === null || typeof value !== "object") return value;
  if (Array.isArray(value)) return [...value];
  return { ...value };
}

export function deepCloneSimple(value) {
  if (value === null || typeof value !== "object") return value;
  if (value instanceof Date) return new Date(value.getTime());
  if (Array.isArray(value)) return value.map(deepCloneSimple);
  const out = {};
  for (const key of Object.keys(value)) out[key] = deepCloneSimple(value[key]);
  return out;
}
