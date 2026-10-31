// src/components/DataTable.jsx
"use client";
import React from "react";

export default function DataTable({ columns = [], rows = [], emptyMessage = "No data" }) {
  if (!rows || rows.length === 0) {
    return <div style={{ padding: 16, textAlign: "center", color: "#6b7280" }}>{emptyMessage}</div>;
  }
  return (
    <div style={{ overflowX: "auto" }}>
      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            {columns.map((c) => (
              <th key={c.key} style={{ textAlign: "left", padding: "8px 12px", borderBottom: "2px solid #e5e7eb", fontSize: 13, color: "#374151" }}>
                {c.label}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr key={row.id || i} style={{ borderBottom: "1px solid #f3f4f6" }}>
              {columns.map((c) => (
                <td key={c.key} style={{ padding: "8px 12px", fontSize: 14 }}>
                  {typeof c.render === "function" ? c.render(row) : row[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
