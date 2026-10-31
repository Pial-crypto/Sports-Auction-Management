// src/components/SkeletonCard.jsx
"use client";
import React from "react";

export default function SkeletonCard({ lines = 3, height = 120 }) {
  return (
    <div style={{ border: "1px solid #e5e7eb", borderRadius: 8, padding: 16, height }} aria-hidden="true">
      <div style={{ height: 16, background: "#e5e7eb", borderRadius: 4, marginBottom: 8, width: "60%" }} />
      {Array.from({ length: lines }).map((_, i) => (
        <div key={i} style={{ height: 12, background: "#f3f4f6", borderRadius: 4, marginBottom: 6, width: i === lines - 1 ? "40%" : "100%" }} />
      ))}
    </div>
  );
}
