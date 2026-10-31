// src/lib/response-helpers.js
export function success(body, status = 200) {
  return { status, body: { ok: true, data: body } };
}

export function created(body) { return success(body, 201); }

export function noContent() { return { status: 204, body: null }; }

export function errorResponse(code, message, status = 400, details = null) {
  return { status, body: { ok: false, error: { code, message, details } } };
}

export function paginated(data, { page, pageSize, total, totalPages }) {
  return success({ items: data, pagination: { page, pageSize, total, totalPages } });
}

export function redirect(url, status = 302) {
  return { status, headers: { Location: url }, body: null };
}
