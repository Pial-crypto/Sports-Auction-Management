// src/lib/validator-presets.js
export const presets = {
  required: (msg = "Required") => (v) => (v === undefined || v === null || v === "" ? msg : true),
  email: (msg = "Invalid email") => (v) => (!v || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? true : msg),
  min: (n, msg) => (v) => (v == null || Number(v) >= n ? true : msg || `Must be >= ${n}`),
  max: (n, msg) => (v) => (v == null || Number(v) <= n ? true : msg || `Must be <= ${n}`),
  minLength: (n, msg) => (v) => (v == null || String(v).length >= n ? true : msg || `Min length ${n}`),
  maxLength: (n, msg) => (v) => (v == null || String(v).length <= n ? true : msg || `Max length ${n}`),
  pattern: (re, msg = "Invalid format") => (v) => (v == null || re.test(v) ? true : msg),
  number: (msg = "Must be number") => (v) => (v == null || v === "" || Number.isFinite(Number(v)) ? true : msg),
  integer: (msg = "Must be integer") => (v) => (v == null || v === "" || Number.isInteger(Number(v)) ? true : msg),
};

export function combine(...validators) {
  return (value) => {
    for (const v of validators) {
      const r = v(value);
      if (r !== true) return r;
    }
    return true;
  };
}
