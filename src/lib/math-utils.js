// src/lib/math-utils.js
export function add(a, b) { return Number(a) + Number(b); }
export function subtract(a, b) { return Number(a) - Number(b); }
export function multiply(a, b) { return Number(a) * Number(b); }
export function divide(a, b) { if (Number(b) === 0) return null; return Number(a) / Number(b); }
export function modulo(a, b) { if (Number(b) === 0) return null; return Number(a) % Number(b); }
export function power(a, b) { return Math.pow(Number(a), Number(b)); }
export function sqrt(value) { if (Number(value) < 0) return null; return Math.sqrt(Number(value)); }
export function abs(value) { return Math.abs(Number(value)); }
export function ceil(value) { return Math.ceil(Number(value)); }
export function floor(value) { return Math.floor(Number(value)); }
export function min(...values) { return Math.min(...values.flat()); }
export function max(...values) { return Math.max(...values.flat()); }
export function average(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return 0;
  return arr.reduce((s, x) => s + Number(x), 0) / arr.length;
}
export function median(arr) {
  if (!Array.isArray(arr) || arr.length === 0) return 0;
  const sorted = [...arr].sort((a, b) => a - b);
  const mid = Math.floor(sorted.length / 2);
  return sorted.length % 2 ? sorted[mid] : (sorted[mid - 1] + sorted[mid]) / 2;
}
export function factorial(n) {
  n = Number(n);
  if (n < 0) return null;
  if (n === 0 || n === 1) return 1;
  let r = 1;
  for (let i = 2; i <= n; i++) r *= i;
  return r;
}
export function gcd(a, b) {
  a = Math.abs(Number(a)); b = Math.abs(Number(b));
  while (b) { [a, b] = [b, a % b]; }
  return a;
}
export function lcm(a, b) { if (!a || !b) return 0; return Math.abs(Number(a) * Number(b)) / gcd(a, b); }
