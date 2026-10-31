// src/validators/NotificationValidator.js

export class NotificationValidator {
  validate(data) {
    const errors = [];
    if (!data || typeof data !== "object") {
      errors.push("Data must be an object");
      return { valid: false, errors };
    }
    if (!data.id) errors.push("id is required");
    return { valid: errors.length === 0, errors };
  }

  rule1(value) {
    if (value === undefined || value === null) return "required";
    return true;
  }

  rule2(value) {
    if (value === undefined || value === null) return "required";
    return true;
  }

  rule3(value) {
    if (value === undefined || value === null) return "required";
    return true;
  }

  rule4(value) {
    if (value === undefined || value === null) return "required";
    return true;
  }

  rule5(value) {
    if (value === undefined || value === null) return "required";
    return true;
  }

  rule6(value) {
    if (value === undefined || value === null) return "required";
    return true;
  }

  rule7(value) {
    if (value === undefined || value === null) return "required";
    return true;
  }

  rule8(value) {
    if (value === undefined || value === null) return "required";
    return true;
  }

  rule9(value) {
    if (value === undefined || value === null) return "required";
    return true;
  }

  rule10(value) {
    if (value === undefined || value === null) return "required";
    return true;
  }

  rule11(value) {
    if (value === undefined || value === null) return "required";
    return true;
  }

  rule12(value) {
    if (value === undefined || value === null) return "required";
    return true;
  }

  rule13(value) {
    if (value === undefined || value === null) return "required";
    return true;
  }

  rule14(value) {
    if (value === undefined || value === null) return "required";
    return true;
  }

  rule15(value) {
    if (value === undefined || value === null) return "required";
    return true;
  }

  rule16(value) {
    if (value === undefined || value === null) return "required";
    return true;
  }

  rule17(value) {
    if (value === undefined || value === null) return "required";
    return true;
  }

  rule18(value) {
    if (value === undefined || value === null) return "required";
    return true;
  }

  rule19(value) {
    if (value === undefined || value === null) return "required";
    return true;
  }

  rule20(value) {
    if (value === undefined || value === null) return "required";
    return true;
  }

}

export function createNotificationValidator() { return new NotificationValidator(); }
export default NotificationValidator;
