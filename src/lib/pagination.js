// src/lib/pagination.js
export function paginate(items, { page = 1, pageSize = 20 } = {}) {
  const total = Array.isArray(items) ? items.length : 0;
  const size = Math.max(1, Number(pageSize) || 20);
  const totalPages = Math.max(1, Math.ceil(total / size));
  const currentPage = Math.min(Math.max(1, Number(page) || 1), totalPages);
  const start = (currentPage - 1) * size;
  const data = Array.isArray(items) ? items.slice(start, start + size) : [];
  return {
    data,
    page: currentPage,
    pageSize: size,
    total,
    totalPages,
    hasNext: currentPage < totalPages,
    hasPrev: currentPage > 1,
  };
}

export function parsePaginationParams(searchParams) {
  const page = Number(searchParams?.get?.("page") || searchParams?.page || 1);
  const pageSize = Number(searchParams?.get?.("pageSize") || searchParams?.pageSize || 20);
  return { page: Number.isFinite(page) && page > 0 ? page : 1, pageSize: Number.isFinite(pageSize) && pageSize > 0 ? pageSize : 20 };
}
