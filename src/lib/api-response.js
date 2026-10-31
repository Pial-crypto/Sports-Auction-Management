// src/lib/api-response.js
export function ok(data, message = "OK") {
  return { status: 200, body: { success: true, message, data } };
}

export function created(data, message = "Created") {
  return { status: 201, body: { success: true, message, data } };
}

export function badRequest(message = "Bad request", details = null) {
  return { status: 400, body: { success: false, message, details } };
}

export function unauthorized(message = "Unauthorized") {
  return { status: 401, body: { success: false, message } };
}

export function forbidden(message = "Forbidden") {
  return { status: 403, body: { success: false, message } };
}

export function notFound(message = "Not found") {
  return { status: 404, body: { success: false, message } };
}

export function conflict(message = "Conflict") {
  return { status: 409, body: { success: false, message } };
}

export function serverError(message = "Internal server error") {
  return { status: 500, body: { success: false, message } };
}

export function paginatedResponse(items, { page, pageSize, total }) {
  return ok({ items, page, pageSize, total, totalPages: Math.ceil(total / pageSize) });
}
