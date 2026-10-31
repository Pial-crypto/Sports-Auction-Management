// src/lib/number-utils.js
export function round(value, decimals = 0) {
  const factor = Math.pow(10, decimals);
  return Math.round(Number(value) * factor) / factor;
}

export function clampNumber(value, min, max) {
  return Math.min(Math.max(Number(value), min), max);
}

export function randomBetween(min, max) {
  return Math.random() * (max - min) + min;
}

export function randomInt(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export function formatCompact(value) {
  const num = Number(value);
  if (!Number.isFinite(num)) return "";
  if (Math.abs(num) >= 1e9) return (num / 1e9).toFixed(1) + "B";
  if (Math.abs(num) >= 1e6) return (num / 1e6).toFixed(1) + "M";
  if (Math.abs(num) >= 1e3) return (num / 1e3).toFixed(1) + "K";
  return String(num);
}

export function isEven(n) { return Number(n) % 2 === 0; }
export function isOdd(n) { return Number(n) % 2 !== 0; }
export function percentage(part, total) {
  if (!total) return 0;
  return (Number(part) / Number(total)) * 100;
}
