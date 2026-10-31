// src/lib/errors.js
export class AppError extends Error {
  constructor(message, { code = "APP_ERROR", status = 500, details = null, cause = null } = {}) {
    super(message);
    this.name = this.constructor.name;
    this.code = code;
    this.status = status;
    this.details = details;
    if (cause) this.cause = cause;
  }
}

export class ValidationError extends AppError {
  constructor(message, details = null) {
    super(message, { code: "VALIDATION_ERROR", status: 400, details });
  }
}

export class NotFoundError extends AppError {
  constructor(resource, id) {
    super(`${resource} not found${id ? `: ${id}` : ""}`, { code: "NOT_FOUND", status: 404, details: { resource, id } });
  }
}

export class UnauthorizedError extends AppError {
  constructor(message = "Unauthorized") {
    super(message, { code: "UNAUTHORIZED", status: 401 });
  }
}

export class ForbiddenError extends AppError {
  constructor(message = "Forbidden") {
    super(message, { code: "FORBIDDEN", status: 403 });
  }
}

export class ConflictError extends AppError {
  constructor(message, details = null) {
    super(message, { code: "CONFLICT", status: 409, details });
  }
}

export class RateLimitError extends AppError {
  constructor(retryAfter = 60) {
    super("Too many requests", { code: "RATE_LIMITED", status: 429, details: { retryAfter } });
    this.retryAfter = retryAfter;
  }
}

export class ExternalServiceError extends AppError {
  constructor(service, cause) {
    super(`External service failure: ${service}`, { code: "EXTERNAL_SERVICE_ERROR", status: 502, cause });
    this.service = service;
  }
}

export function isAppError(err) {
  return err instanceof AppError;
}

export function toErrorResponse(err, correlationId) {
  const status = err?.status || 500;
  const code = err?.code || "INTERNAL_ERROR";
  const message = err instanceof AppError ? err.message : "Internal server error";
  const payload = {
    error: { code, message, correlationId: correlationId || null },
  };
  if (err instanceof AppError && err.details) payload.error.details = err.details;
  if (process.env.NODE_ENV !== "production" && !(err instanceof AppError)) {
    payload.error.debug = err?.message;
  }
  return { status, payload };
}

export function wrapUnknown(err) {
  if (err instanceof AppError) return err;
  return new AppError(err?.message || "Unknown error", { cause: err });
}

