// src/lib/boolean-utils.js
export function isTrue(value) { return value === true; }
export function isFalse(value) { return value === false; }
export function toBooleanStrict(value) {
  if (value === true || value === "true" || value === 1 || value === "1") return true;
  if (value === false || value === "false" || value === 0 || value === "0") return false;
  return null;
}
export function xor(a, b) { return !!a !== !!b; }
export function nand(a, b) { return !(a && b); }
export function nor(a, b) { return !(a || b); }
export function implies(a, b) { return !a || !!b; }
export function iff(a, b) { return !!a === !!b; }
