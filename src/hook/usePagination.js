// src/hook/usePagination.js
import { useState, useMemo } from "react";
import { paginate } from "@/lib/pagination.js";

export function usePagination(items, { pageSize = 10, initialPage = 1 } = {}) {
  const [page, setPage] = useState(initialPage);
  const result = useMemo(() => paginate(items, { page, pageSize }), [items, page, pageSize]);
  const nextPage = () => setPage((p) => Math.min(p + 1, result.totalPages));
  const prevPage = () => setPage((p) => Math.max(p - 1, 1));
  const goTo = (p) => setPage(Math.min(Math.max(1, p), result.totalPages));
  return { ...result, setPage: goTo, nextPage, prevPage };
}
