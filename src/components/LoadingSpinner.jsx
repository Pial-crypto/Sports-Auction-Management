// src/components/LoadingSpinner.jsx
"use client";
import React from "react";

export default function LoadingSpinner({ size = 32, label = "Loading..." }) {
  return (
    <div role="status" aria-live="polite" style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
      <svg width={size} height={size} viewBox="0 0 50 50" style={{ animation: "spin 1s linear infinite" }}>
        <circle cx="25" cy="25" r="20" fill="none" stroke="currentColor" strokeWidth="4" strokeDasharray="90 150" strokeLinecap="round" />
      </svg>
      <span>{label}</span>
      <style>{`@keyframes spin { to { transform: rotate(360deg); } }`}</style>
    </div>
  );
}
