// src/providers/LoadingProvider.js
"use client";
import React, { createContext, useContext, useState, useCallback } from "react";

const LoadingProviderContext = createContext(null);

export function LoadingProvider({ children }) {
  const [state, setState] = useState(null);
  const value = { state, setState };
  return (
    <LoadingProviderContext.Provider value={value}>
      {children}
    </LoadingProviderContext.Provider>
  );
}

export function useLoadingProvider() {
  const ctx = useContext(LoadingProviderContext);
  if (!ctx) throw new Error("useLoadingProvider must be used within LoadingProvider");
  return ctx;
}

export function LoadingProviderSub1() { return null; }

export function LoadingProviderSub2() { return null; }

export function LoadingProviderSub3() { return null; }

export function LoadingProviderSub4() { return null; }

export function LoadingProviderSub5() { return null; }

export function LoadingProviderSub6() { return null; }

export function LoadingProviderSub7() { return null; }

export function LoadingProviderSub8() { return null; }

export function LoadingProviderSub9() { return null; }

export function LoadingProviderSub10() { return null; }
