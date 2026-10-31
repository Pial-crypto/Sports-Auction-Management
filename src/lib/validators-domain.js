// src/lib/validators-domain.js
import { isNonEmptyString, isPositiveNumber, isNonNegativeNumber, isDate, validate } from "./validation.js";

export function validateTournamentInput(input) {
  return validate(input, [
    { field: "name", check: "required", message: "Name is required" },
    { field: "name", check: (v) => isNonEmptyString(v), message: "Name must be a non-empty string" },
    { field: "budget", check: (v) => v == null || isNonNegativeNumber(v), message: "Budget must be non-negative", optional: true },
    { field: "startDate", check: (v) => v == null || isDate(v), message: "startDate must be a valid date", optional: true },
    { field: "endDate", check: (v) => v == null || isDate(v), message: "endDate must be a valid date", optional: true },
  ]);
}

export function validatePlayerInput(input) {
  return validate(input, [
    { field: "name", check: "required", message: "Name is required" },
    { field: "position", check: (v) => v == null || typeof v === "string", message: "Position must be string", optional: true },
    { field: "basePrice", check: (v) => v == null || isNonNegativeNumber(v), message: "basePrice must be non-negative", optional: true },
    { field: "age", check: (v) => v == null || (Number.isInteger(v) && v > 0), message: "age must be positive integer", optional: true },
  ]);
}

export function validateMatchInput(input) {
  return validate(input, [
    { field: "homeTeam", check: "required", message: "homeTeam is required" },
    { field: "awayTeam", check: "required", message: "awayTeam is required" },
    { field: "scheduledAt", check: (v) => v == null || isDate(v), message: "scheduledAt must be valid date", optional: true },
  ]);
}

export function validateBidInput(input) {
  return validate(input, [
    { field: "bidAmount", check: "required", message: "bidAmount is required" },
    { field: "bidAmount", check: (v) => isPositiveNumber(v), message: "bidAmount must be positive" },
    { field: "bidder", check: "required", message: "bidder is required" },
  ]);
}

export function validateBudgetInput(input) {
  return validate(input, [
    { field: "ownerId", check: "required", message: "ownerId is required" },
    { field: "initialAmount", check: (v) => v == null || isNonNegativeNumber(v), message: "initialAmount must be non-negative", optional: true },
  ]);
}
