// src/lib/feature-flags.js
const flags = new Map();

export function setFlag(name, value) {
  flags.set(name, !!value);
}

export function getFlag(name, defaultValue = false) {
  if (!flags.has(name)) return defaultValue;
  return flags.get(name);
}

export function getAllFlags() {
  return Object.fromEntries(flags);
}

export function resetFlags() {
  flags.clear();
}

export function isEnabled(name, context = {}) {
  const value = getFlag(name, false);
  if (typeof value === "function") return value(context);
  return !!value;
}
