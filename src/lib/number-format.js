// src/lib/number-format.js
export function formatWithCommas(value) {
  return Number(value).toLocaleString("en-US");
}

export function formatFixed(value, decimals = 2) {
  return Number(value).toFixed(decimals);
}

export function formatScientific(value) {
  return Number(value).toExponential();
}

export function formatOrdinal(n) {
  const num = Number(n);
  const suffixes = ["th", "st", "nd", "rd"];
  const v = num % 100;
  return num + (suffixes[(v - 20) % 10] || suffixes[v] || suffixes[0]);
}

export function formatBytes(bytes, decimals = 2) {
  if (bytes === 0) return "0 Bytes";
  const k = 1024;
  const sizes = ["Bytes", "KB", "MB", "GB", "TB"];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(decimals)) + " " + sizes[i];
}
