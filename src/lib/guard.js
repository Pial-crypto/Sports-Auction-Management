// src/lib/guard.js
export function assertCondition(condition, message = "Assertion failed") {
  if (!condition) throw new Error(message);
}

export function assertDefined(value, name = "value") {
  if (value === undefined || value === null) throw new Error(`${name} must be defined`);
  return value;
}

export function assertString(value, name = "value") {
  if (typeof value !== "string") throw new Error(`${name} must be a string`);
  return value;
}

export function assertNumber(value, name = "value") {
  if (typeof value !== "number" || Number.isNaN(value)) throw new Error(`${name} must be a number`);
  return value;
}

export function assertArray(value, name = "value") {
  if (!Array.isArray(value)) throw new Error(`${name} must be an array`);
  return value;
}

export function assertObject(value, name = "value") {
  if (value === null || typeof value !== "object" || Array.isArray(value)) throw new Error(`${name} must be an object`);
  return value;
}
