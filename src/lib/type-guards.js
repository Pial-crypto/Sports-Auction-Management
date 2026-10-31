// src/lib/type-guards.js
export function isPlainObject(value) {
  return value !== null && typeof value === "object" && !Array.isArray(value) && Object.prototype.toString.call(value) === "[object Object]";
}

export function isFunction(value) { return typeof value === "function"; }
export function isArray(value) { return Array.isArray(value); }
export function isNull(value) { return value === null; }
export function isUndefined(value) { return value === undefined; }
export function isNullish(value) { return value === null || value === undefined; }
export function isPrimitive(value) {
  return value === null || (typeof value !== "object" && typeof value !== "function");
}
export function isPromise(value) { return value !== null && typeof value === "object" && typeof value.then === "function"; }
export function isDateObject(value) { return value instanceof Date; }
export function isRegExp(value) { return value instanceof RegExp; }
export function isError(value) { return value instanceof Error; }
export function isMap(value) { return value instanceof Map; }
export function isSet(value) { return value instanceof Set; }
export function isSymbol(value) { return typeof value === "symbol"; }
export function isBigInt(value) { return typeof value === "bigint"; }
