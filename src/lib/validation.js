// src/lib/validation.js
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isString(value) {
  return typeof value === "string";
}

export function isNumber(value) {
  return typeof value === "number" && Number.isFinite(value);
}

export function isInteger(value) {
  return Number.isInteger(value);
}

export function isBoolean(value) {
  return typeof value === "boolean";
}

export function isEmail(value) {
  return isString(value) && EMAIL_RE.test(value.trim());
}

export function isNonEmptyString(value) {
  return isString(value) && value.trim().length > 0;
}

export function isPositiveNumber(value) {
  return isNumber(value) && value > 0;
}

export function isNonNegativeNumber(value) {
  return isNumber(value) && value >= 0;
}

export function isDate(value) {
  if (value instanceof Date) return !Number.isNaN(value.getTime());
  if (isString(value)) {
    const d = new Date(value);
    return !Number.isNaN(d.getTime());
  }
  return false;
}

export function isUUID(value) {
  return isString(value) && /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

export function isObjectId(value) {
  return isString(value) && /^[a-f\d]{24}$/i.test(value);
}

export function sanitizeString(value, { maxLength = 1000, trim = true } = {}) {
  if (!isString(value)) return "";
  let out = trim ? value.trim() : value;
  out = out.replace(/[\u0000-\u001f\u007f]/g, "");
  if (out.length > maxLength) out = out.slice(0, maxLength);
  return out;
}

export function sanitizeObject(obj, allowedKeys) {
  if (!obj || typeof obj !== "object" || Array.isArray(obj)) return {};
  const allowed = new Set(allowedKeys);
  const out = {};
  for (const key of Object.keys(obj)) {
    if (allowed.has(key)) out[key] = obj[key];
  }
  return out;
}

export function requireFields(obj, fields) {
  const missing = [];
  for (const field of fields) {
    if (obj == null || obj[field] === undefined || obj[field] === null || obj[field] === "") {
      missing.push(field);
    }
  }
  return missing;
}

export function validate(value, rules) {
  const errors = [];
  for (const rule of rules) {
    const { field, check, message } = rule;
    const target = value && Object.prototype.hasOwnProperty.call(value, field) ? value[field] : undefined;
    let ok = true;
    if (typeof check === "function") ok = check(target, value);
    else if (check === "required") ok = target !== undefined && target !== null && target !== "";
    else if (check === "string") ok = isString(target);
    else if (check === "number") ok = isNumber(target);
    else if (check === "email") ok = isEmail(target);
    else if (check === "boolean") ok = isBoolean(target);
    ok = rule.optional && (target === undefined || target === null || target === "") ? true : ok;
    if (!ok) errors.push({ field, message: message || `${field} is invalid` });
  }
  return { valid: errors.length === 0, errors };
}

export function coerceNumber(value, fallback = 0) {
  const n = Number(value);
  return Number.isFinite(n) ? n : fallback;
}

export function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max);
}

