// src/lib/validator-rules.js
export const rules = {
  required: (msg = "Required") => (v) => (v !== undefined && v !== null && v !== "" ? true : msg),
  email: (msg = "Invalid email") => (v) => (!v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? true : msg),
  min: (n, msg = `Min ${n}`) => (v) => (v == null || Number(v) >= n ? true : msg),
  max: (n, msg = `Max ${n}`) => (v) => (v == null || Number(v) <= n ? true : msg),
  minLength: (n, msg = `Min length ${n}`) => (v) => (v == null || String(v).length >= n ? true : msg),
  maxLength: (n, msg = `Max length ${n}`) => (v) => (v == null || String(v).length <= n ? true : msg),
  pattern: (re, msg = "Invalid format") => (v) => (v == null || re.test(v) ? true : msg),
  number: (msg = "Must be number") => (v) => (v == null || v === "" || Number.isFinite(Number(v)) ? true : msg),
  integer: (msg = "Must be integer") => (v) => (v == null || v === "" || Number.isInteger(Number(v)) ? true : msg),
  url: (msg = "Invalid URL") => (v) => {
    if (!v) return true;
    try { new URL(v); return true; } catch { return msg; }
  },
};

export function applyRules(value, ruleList) {
  for (const rule of ruleList) {
    const result = rule(value);
    if (result !== true) return result;
  }
  return true;
}
