// src/lib/field-validator.js
export function createFieldValidator(rules) {
  return function validateField(name, value) {
    const rule = rules[name];
    if (!rule) return { valid: true, errors: [] };
    const errors = [];
    if (rule.required && (value === undefined || value === null || value === "")) {
      errors.push(`${name} is required`);
    }
    if (value != null && value !== "" && rule.type === "email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
      errors.push(`${name} must be a valid email`);
    }
    if (value != null && value !== "" && rule.minLength != null && String(value).length < rule.minLength) {
      errors.push(`${name} must be at least ${rule.minLength} characters`);
    }
    if (value != null && value !== "" && rule.maxLength != null && String(value).length > rule.maxLength) {
      errors.push(`${name} must be at most ${rule.maxLength} characters`);
    }
    if (value != null && value !== "" && rule.min != null && Number(value) < rule.min) {
      errors.push(`${name} must be >= ${rule.min}`);
    }
    if (value != null && value !== "" && rule.max != null && Number(value) > rule.max) {
      errors.push(`${name} must be <= ${rule.max}`);
    }
    if (value != null && value !== "" && typeof rule.pattern === "function" && !rule.pattern(value)) {
      errors.push(`${name} format is invalid`);
    }
    return { valid: errors.length === 0, errors };
  };
}
