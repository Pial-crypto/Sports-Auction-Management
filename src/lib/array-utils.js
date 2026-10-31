// src/lib/array-utils.js
export function chunk(arr, size) {
  if (!Array.isArray(arr) || size <= 0) return [];
  const out = [];
  for (let i = 0; i < arr.length; i += size) out.push(arr.slice(i, i + size));
  return out;
}

export function flatten(arr, depth = 1) {
  if (depth <= 0) return [...arr];
  return arr.reduce((acc, val) => acc.concat(Array.isArray(val) ? flatten(val, depth - 1) : val), []);
}

export function unique(arr) {
  return [...new Set(arr)];
}

export function difference(a, b) {
  const set = new Set(b);
  return (a || []).filter((x) => !set.has(x));
}

export function intersection(a, b) {
  const set = new Set(b);
  return (a || []).filter((x) => set.has(x));
}

export function sumBy(arr, fn) {
  return (arr || []).reduce((s, x) => s + (typeof fn === "function" ? fn(x) : Number(x?.[fn] || 0)), 0);
}

export function maxBy(arr, fn) {
  if (!arr?.length) return undefined;
  return arr.reduce((best, cur) => {
    const bv = typeof fn === "function" ? fn(best) : best?.[fn];
    const cv = typeof fn === "function" ? fn(cur) : cur?.[fn];
    return cv > bv ? cur : best;
  });
}

export function minBy(arr, fn) {
  if (!arr?.length) return undefined;
  return arr.reduce((best, cur) => {
    const bv = typeof fn === "function" ? fn(best) : best?.[fn];
    const cv = typeof fn === "function" ? fn(cur) : cur?.[fn];
    return cv < bv ? cur : best;
  });
}
