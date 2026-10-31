// src/lib/schema-builder.js
export function buildSchema(fields) {
  return {
    fields,
    validate(data) {
      const errors = [];
      for (const field of fields) {
        const value = data?.[field.name];
        if (field.required && (value === undefined || value === null || value === "")) {
          errors.push(`${field.name} is required`);
          continue;
        }
        if (value == null || value === "") continue;
        if (field.type === "string" && typeof value !== "string") errors.push(`${field.name} must be string`);
        if (field.type === "number" && !Number.isFinite(Number(value))) errors.push(`${field.name} must be number`);
        if (field.type === "boolean" && typeof value !== "boolean") errors.push(`${field.name} must be boolean`);
        if (field.min != null && Number(value) < field.min) errors.push(`${field.name} min ${field.min}`);
        if (field.max != null && Number(value) > field.max) errors.push(`${field.name} max ${field.max}`);
        if (field.minLength != null && String(value).length < field.minLength) errors.push(`${field.name} minLength ${field.minLength}`);
        if (field.maxLength != null && String(value).length > field.maxLength) errors.push(`${field.name} maxLength ${field.maxLength}`);
      }
      return { valid: errors.length === 0, errors };
    },
  };
}
