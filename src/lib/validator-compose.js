// src/lib/validator-compose.js
export function composeValidators(...validators) {
  return (value) => {
    const errors = [];
    for (const v of validators) {
      const r = v(value);
      if (r && r.valid === false) errors.push(...(r.errors || []));
      else if (r === false) errors.push({ field: null, message: "Validation failed" });
    }
    return { valid: errors.length === 0, errors };
  };
}

export function required(field) {
  return (obj) => ({ valid: obj?.[field] !== undefined && obj?.[field] !== null && obj?.[field] !== "", errors: obj?.[field] ? [] : [{ field, message: `${field} is required` }] });
}

export function minLength(field, min) {
  return (obj) => {
    const v = obj?.[field];
    const ok = typeof v === "string" && v.length >= min;
    return { valid: ok, errors: ok ? [] : [{ field, message: `${field} must be at least ${min} chars` }] };
  };
}
