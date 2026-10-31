// src/lib/error-factory.js
import { AppError, ValidationError, NotFoundError, UnauthorizedError, ForbiddenError, ConflictError } from "./errors.js";

export const Errors = {
  validation: (msg, details) => new ValidationError(msg, details),
  notFound: (resource, id) => new NotFoundError(resource, id),
  unauthorized: (msg) => new UnauthorizedError(msg),
  forbidden: (msg) => new ForbiddenError(msg),
  conflict: (msg, details) => new ConflictError(msg, details),
  internal: (msg) => new AppError(msg, { code: "INTERNAL_ERROR", status: 500 }),
  badRequest: (msg) => new AppError(msg, { code: "BAD_REQUEST", status: 400 }),
  tooMany: (retryAfter) => new (require("./errors.js").RateLimitError)(retryAfter),
};

export function fromHttpStatus(status, message) {
  const map = {
    400: () => new AppError(message || "Bad request", { code: "BAD_REQUEST", status: 400 }),
    401: () => new UnauthorizedError(message),
    403: () => new ForbiddenError(message),
    404: () => new NotFoundError("Resource", message),
    409: () => new ConflictError(message || "Conflict"),
    429: () => new AppError(message || "Too many requests", { code: "RATE_LIMITED", status: 429 }),
    500: () => new AppError(message || "Internal error", { code: "INTERNAL_ERROR", status: 500 }),
  };
  const factory = map[status] || map[500];
  return factory();
}
