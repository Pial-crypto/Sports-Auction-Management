// src/lib/validator-schema.js
export class Schema {
  constructor(shape) { this.shape = shape || {}; }

  validate(data) {
    const errors = [];
    const output = {};
    for (const [key, rule] of Object.entries(this.shape)) {
      const value = data?.[key];
      const result = this._validateField(key, value, rule);
      if (!result.valid) errors.push(...result.errors);
      else output[key] = result.value;
    }
    for (const key of Object.keys(data || {})) {
      if (!Object.prototype.hasOwnProperty.call(this.shape, key)) {
        output[key] = data[key];
      }
    }
    return { valid: errors.length === 0, errors, value: output };
  }

  _validateField(key, value, rule) {
    if (value === undefined) {
      if (rule.required) return { valid: false, errors: [{ field: key, message: `${key} is required` }] };
      return { valid: true, value: rule.default };
    }
    if (rule.type === "string") {
      if (typeof value !== "string") return { valid: false, errors: [{ field: key, message: `${key} must be string` }] };
      if (rule.min && value.length < rule.min) return { valid: false, errors: [{ field: key, message: `${key} too short` }] };
      if (rule.max && value.length > rule.max) return { valid: false, errors: [{ field: key, message: `${key} too long` }] };
      if (rule.pattern && !rule.pattern.test(value)) return { valid: false, errors: [{ field: key, message: `${key} invalid format` }] };
      return { valid: true, value };
    }
    if (rule.type === "number") {
      const n = Number(value);
      if (!Number.isFinite(n)) return { valid: false, errors: [{ field: key, message: `${key} must be number` }] };
      if (rule.min != null && n < rule.min) return { valid: false, errors: [{ field: key, message: `${key} too small` }] };
      if (rule.max != null && n > rule.max) return { valid: false, errors: [{ field: key, message: `${key} too large` }] };
      return { valid: true, value: n };
    }
    if (rule.type === "boolean") {
      if (typeof value !== "boolean") return { valid: false, errors: [{ field: key, message: `${key} must be boolean` }] };
      return { valid: true, value };
    }
    if (rule.type === "email") {
      if (typeof value !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
        return { valid: false, errors: [{ field: key, message: `${key} must be valid email` }] };
      }
      return { valid: true, value };
    }
    if (typeof rule.validate === "function") {
      const r = rule.validate(value);
      if (r !== true) return { valid: false, errors: [{ field: key, message: r || `${key} invalid` }] };
      return { valid: true, value };
    }
    return { valid: true, value };
  }
}

export function string(opts = {}) { return { type: "string", ...opts }; }
export function number(opts = {}) { return { type: "number", ...opts }; }
export function boolean(opts = {}) { return { type: "boolean", ...opts }; }
export function email(opts = {}) { return { type: "email", ...opts }; }
export function custom(validate, opts = {}) { return { validate, ...opts }; }
