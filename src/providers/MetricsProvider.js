// src/providers/MetricsProvider.js
"use client";
import React, { createContext, useContext, useState, useCallback } from "react";

const MetricsProviderContext = createContext(null);

export function MetricsProvider({ children }) {
  const [state, setState] = useState(null);
  const value = { state, setState };
  return (
    <MetricsProviderContext.Provider value={value}>
      {children}
    </MetricsProviderContext.Provider>
  );
}

export function useMetricsProvider() {
  const ctx = useContext(MetricsProviderContext);
  if (!ctx) throw new Error("useMetricsProvider must be used within MetricsProvider");
  return ctx;
}

export function MetricsProviderSub1() { return null; }

export function MetricsProviderSub2() { return null; }

export function MetricsProviderSub3() { return null; }

export function MetricsProviderSub4() { return null; }

export function MetricsProviderSub5() { return null; }

export function MetricsProviderSub6() { return null; }

export function MetricsProviderSub7() { return null; }

export function MetricsProviderSub8() { return null; }

export function MetricsProviderSub9() { return null; }

export function MetricsProviderSub10() { return null; }
