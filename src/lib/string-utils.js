// src/lib/string-utils.js
export function isEmptyString(value) {
  return value == null || String(value).trim() === "";
}

export function toCamelCase(text) {
  return String(text).replace(/[-_ ]+(\w)/g, (_, c) => c.toUpperCase()).replace(/^\w/, (c) => c.toLowerCase());
}

export function toSnakeCase(text) {
  return String(text).replace(/([A-Z])/g, "_$1").toLowerCase().replace(/^_/, "").replace(/[- ]+/g, "_");
}

export function toKebabCase(text) {
  return String(text).replace(/([A-Z])/g, "-$1").toLowerCase().replace(/^-/, "").replace(/[_ ]+/g, "-");
}

export function escapeHtml(text) {
  return String(text).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#039;");
}

export function stripHtml(text) {
  return String(text).replace(/<[^>]*>/g, "");
}

export function randomString(length = 8) {
  const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
  let out = "";
  for (let i = 0; i < length; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}

export function pluralize(count, singular, plural) {
  const p = plural || singular + "s";
  return count === 1 ? singular : p;
}
