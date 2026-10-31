// src/hook/useFormValidation.js
import { useState, useCallback } from "react";
import { validate, requireFields } from "@/lib/validation";

export function useFormValidation(initialValues = {}, rules = []) {
  const [values, setValues] = useState(initialValues);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  const setValue = useCallback((name, value) => {
    setValues((prev) => ({ ...prev, [name]: value }));
  }, []);

  const handleChange = useCallback((event) => {
    const { name, value, type, checked } = event.target;
    setValues((prev) => ({ ...prev, [name]: type === "checkbox" ? checked : value }));
  }, []);

  const handleBlur = useCallback((event) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
  }, []);

  const runValidation = useCallback(() => {
    const result = validate(values, rules);
    const errorMap = {};
    for (const e of result.errors) errorMap[e.field] = e.message;
    setErrors(errorMap);
    return result.valid;
  }, [values, rules]);

  const reset = useCallback((next = initialValues) => {
    setValues(next);
    setErrors({});
    setTouched({});
  }, [initialValues]);

  const isValid = Object.keys(errors).length === 0;
  return { values, errors, touched, setValue, handleChange, handleBlur, validate: runValidation, reset, isValid };
}

export function useRequiredFields(values, required) {
  const missing = requireFields(values, required);
  return { missing, valid: missing.length === 0 };
}

