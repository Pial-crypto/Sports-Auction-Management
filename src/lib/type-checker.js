// src/lib/type-checker.js
export function isStringType(v) { return typeof v === "string"; }
export function isNumberType(v) { return typeof v === "number" && !Number.isNaN(v); }
export function isBooleanType(v) { return typeof v === "boolean"; }
export function isArrayType(v) { return Array.isArray(v); }
export function isObjectType(v) { return v !== null && typeof v === "object" && !Array.isArray(v); }
export function isFunctionType(v) { return typeof v === "function"; }
export function isDateType(v) { return v instanceof Date && !Number.isNaN(v.getTime()); }
export function isNullType(v) { return v === null; }
export function isUndefinedType(v) { return v === undefined; }

export function typeOf(v) {
  if (v === null) return "null";
  if (Array.isArray(v)) return "array";
  if (v instanceof Date) return "date";
  return typeof v;
}
