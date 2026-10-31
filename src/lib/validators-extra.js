// src/lib/validators-extra.js
export function isUrl(value) {
  if (typeof value !== "string") return false;
  try {
    const u = new URL(value);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch {
    return false;
  }
}

export function isPhone(value) {
  return typeof value === "string" && /^\+?[0-9\s\-()]{7,20}$/.test(value);
}

export function isStrongPassword(value) {
  return typeof value === "string" && value.length >= 8 && /[A-Z]/.test(value) && /[a-z]/.test(value) && /\d/.test(value) && /[^A-Za-z0-9]/.test(value);
}

export function isHexColor(value) {
  return typeof value === "string" && /^#?[0-9a-f]{3,8}$/i.test(value);
}

export function isSlug(value) {
  return typeof value === "string" && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);
}

export function isPositiveInteger(value) {
  return Number.isInteger(value) && value > 0;
}

export function inRange(value, min, max) {
  const n = Number(value);
  return Number.isFinite(n) && n >= min && n <= max;
}
