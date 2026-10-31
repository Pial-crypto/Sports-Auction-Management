// src/lib/form-helpers.js
export function getFormData(form) {
  const data = {};
  const fd = new FormData(form);
  for (const [key, value] of fd.entries()) {
    if (Object.prototype.hasOwnProperty.call(data, key)) {
      if (!Array.isArray(data[key])) data[key] = [data[key]];
      data[key].push(value);
    } else {
      data[key] = value;
    }
  }
  return data;
}

export function resetForm(form) {
  if (form && typeof form.reset === "function") form.reset();
}

export function setFieldError(form, fieldName, message) {
  const field = form?.elements?.[fieldName];
  if (field) {
    field.setCustomValidity(message);
    field.reportValidity();
  }
}

export function clearFieldError(form, fieldName) {
  const field = form?.elements?.[fieldName];
  if (field) field.setCustomValidity("");
}
