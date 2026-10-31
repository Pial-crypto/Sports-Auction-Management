// src/lib/object-utils.js
export function pick(obj, keys) {
  const out = {};
  for (const k of keys || []) if (obj && Object.prototype.hasOwnProperty.call(obj, k)) out[k] = obj[k];
  return out;
}

export function omit(obj, keys) {
  const set = new Set(keys || []);
  const out = {};
  for (const k of Object.keys(obj || {})) if (!set.has(k)) out[k] = obj[k];
  return out;
}

export function mergeDeep(target, source) {
  const out = { ...target };
  for (const key of Object.keys(source || {})) {
    const tv = target?.[key];
    const sv = source[key];
    if (tv && typeof tv === "object" && !Array.isArray(tv) && sv && typeof sv === "object" && !Array.isArray(sv)) {
      out[key] = mergeDeep(tv, sv);
    } else {
      out[key] = sv;
    }
  }
  return out;
}

export function isEmpty(obj) {
  if (obj == null) return true;
  if (Array.isArray(obj)) return obj.length === 0;
  if (typeof obj === "object") return Object.keys(obj).length === 0;
  return false;
}

export function get(obj, path, defaultValue) {
  const parts = Array.isArray(path) ? path : String(path).split(".");
  let cur = obj;
  for (const p of parts) {
    if (cur == null || typeof cur !== "object") return defaultValue;
    cur = cur[p];
  }
  return cur === undefined ? defaultValue : cur;
}

export function set(obj, path, value) {
  const parts = Array.isArray(path) ? path : String(path).split(".");
  let cur = obj;
  for (let i = 0; i < parts.length - 1; i++) {
    if (cur[parts[i]] == null || typeof cur[parts[i]] !== "object") cur[parts[i]] = {};
    cur = cur[parts[i]];
  }
  cur[parts[parts.length - 1]] = value;
  return obj;
}
