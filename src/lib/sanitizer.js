// src/lib/sanitizer.js
export function stripTags(input) {
  if (input == null) return "";
  return String(input).replace(/<[^>]*>/g, "");
}

export function escapeForHtml(input) {
  if (input == null) return "";
  return String(input)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function normalizeWhitespace(input) {
  if (input == null) return "";
  return String(input).replace(/\s+/g, " ").trim();
}

export function removeControlChars(input) {
  if (input == null) return "";
  return String(input).replace(/[\u0000-\u001f\u007f-\u009f]/g, "");
}

export function sanitizeFilename(input) {
  if (input == null) return "";
  return String(input).replace(/[^a-zA-Z0-9._-]/g, "_").replace(/_+/g, "_");
}

export function sanitizeObjectDeep(obj, sanitizer = (v) => v) {
  if (obj === null || typeof obj !== "object") return sanitizer(obj);
  if (Array.isArray(obj)) return obj.map((v) => sanitizeObjectDeep(v, sanitizer));
  const out = {};
  for (const key of Object.keys(obj)) out[key] = sanitizeObjectDeep(obj[key], sanitizer);
  return out;
}
