// src/lib/encoding.js
export function toBase64(input) {
  if (typeof Buffer !== "undefined") return Buffer.from(String(input)).toString("base64");
  return btoa(String(input));
}

export function fromBase64(input) {
  if (typeof Buffer !== "undefined") return Buffer.from(String(input), "base64").toString("utf8");
  return atob(String(input));
}

export function urlEncode(input) {
  return encodeURIComponent(String(input));
}

export function urlDecode(input) {
  try { return decodeURIComponent(String(input)); } catch { return String(input); }
}

export function htmlEncode(input) {
  return String(input).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function htmlDecode(input) {
  return String(input).replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
}
