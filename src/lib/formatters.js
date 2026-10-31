// src/lib/formatters.js
export function formatCurrency(value, { currency = "USD", locale = "en-US" } = {}) {
  const num = Number(value);
  if (!Number.isFinite(num)) return "";
  return new Intl.NumberFormat(locale, { style: "currency", currency }).format(num);
}

export function formatNumber(value, { locale = "en-US", decimals } = {}) {
  const num = Number(value);
  if (!Number.isFinite(num)) return "";
  return new Intl.NumberFormat(locale, decimals != null ? { minimumFractionDigits: decimals, maximumFractionDigits: decimals } : {}).format(num);
}

export function formatPercent(value, { decimals = 1 } = {}) {
  const num = Number(value);
  if (!Number.isFinite(num)) return "";
  return `${num.toFixed(decimals)}%`;
}

export function truncate(text, length = 100, suffix = "...") {
  if (!text) return "";
  if (text.length <= length) return text;
  return text.slice(0, length - suffix.length) + suffix;
}

export function slugify(text) {
  if (!text) return "";
  return String(text).toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}

export function capitalize(text) {
  if (!text) return "";
  return String(text).charAt(0).toUpperCase() + String(text).slice(1);
}

export function titleCase(text) {
  if (!text) return "";
  return String(text).split(/\s+/).map(capitalize).join(" ");
}
