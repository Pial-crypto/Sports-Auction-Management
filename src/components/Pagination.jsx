// src/components/Pagination.jsx
"use client";
import React from "react";

export default function Pagination({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null;
  return (
    <div style={{ display: "flex", gap: 8, alignItems: "center", justifyContent: "center", padding: 12 }}>
      <button disabled={page <= 1} onClick={() => onPageChange(page - 1)} type="button">Prev</button>
      <span>Page {page} of {totalPages}</span>
      <button disabled={page >= totalPages} onClick={() => onPageChange(page + 1)} type="button">Next</button>
    </div>
  );
}
