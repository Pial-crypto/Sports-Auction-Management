// src/lib/form-validator.js
export function createFormValidator(fieldRules) {
  const validators = {};
  for (const [field, rules] of Object.entries(fieldRules)) {
    validators[field] = (value) => {
      const errors = [];
      if (rules.required && (value === undefined || value === null || value === "")) errors.push("Required");
      if (value != null && value !== "" && rules.minLength && String(value).length < rules.minLength) errors.push(`Min length ${rules.minLength}`);
      if (value != null && value !== "" && rules.maxLength && String(value).length > rules.maxLength) errors.push(`Max length ${rules.maxLength}`);
      if (value != null && value !== "" && rules.min != null && Number(value) < rules.min) errors.push(`Min ${rules.min}`);
      if (value != null && value !== "" && rules.max != null && Number(value) > rules.max) errors.push(`Max ${rules.max}`);
      if (value != null && value !== "" && rules.pattern && !rules.pattern.test(value)) errors.push("Invalid format");
      if (value != null && value !== "" && typeof rules.custom === "function") {
        const r = rules.custom(value);
        if (r !== true) errors.push(r || "Invalid");
      }
      return { valid: errors.length === 0, errors };
    };
  }
  return {
    validateField(field, value) {
      const fn = validators[field];
      return fn ? fn(value) : { valid: true, errors: [] };
    },
    validateAll(values) {
      const errors = {};
      let valid = true;
      for (const field of Object.keys(fieldRules)) {
        const r = this.validateField(field, values?.[field]);
        if (!r.valid) { errors[field] = r.errors; valid = false; }
      }
      return { valid, errors };
    },
  };
}
