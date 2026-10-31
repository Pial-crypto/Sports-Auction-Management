// src/lib/string-format.js
export function padLeft(str, len, char = " ") {
  str = String(str);
  while (str.length < len) str = char + str;
  return str;
}

export function padRight(str, len, char = " ") {
  str = String(str);
  while (str.length < len) str += char;
  return str;
}

export function repeat(str, count) {
  return String(str).repeat(Math.max(0, count));
}

export function reverse(str) {
  return String(str).split("").reverse().join("");
}

export function wordCount(str) {
  return String(str).trim().split(/\s+/).filter(Boolean).length;
}

export function charCount(str) { return String(str).length; }
export function lineCount(str) { return String(str).split(/\n/).length; }
