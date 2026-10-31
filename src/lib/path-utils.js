// src/lib/path-utils.js
export function joinPath(...parts) {
  return parts.filter(Boolean).join("/").replace(/\/+/g, "/").replace(/\/$/, "") || "/";
}

export function getBaseName(p) {
  if (!p) return "";
  return String(p).split(/[\\/]/).pop();
}

export function getDirName(p) {
  if (!p) return "";
  const parts = String(p).split(/[\\/]/);
  parts.pop();
  return parts.join("/") || "/";
}

export function getExtension(p) {
  const base = getBaseName(p);
  const idx = base.lastIndexOf(".");
  return idx >= 0 ? base.slice(idx + 1).toLowerCase() : "";
}

export function isAbsolute(p) {
  return /^([a-z]:[\\/]|\/|\\\\)/i.test(String(p));
}

export function normalizeSlashes(p) {
  return String(p).replace(/\\/g, "/");
}
