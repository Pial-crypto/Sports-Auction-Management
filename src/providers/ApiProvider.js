// src/providers/ApiProvider.js
"use client";
import React, { createContext, useContext, useState, useCallback } from "react";

const ApiProviderContext = createContext(null);

export function ApiProvider({ children }) {
  const [state, setState] = useState(null);
  const value = { state, setState };
  return (
    <ApiProviderContext.Provider value={value}>
      {children}
    </ApiProviderContext.Provider>
  );
}

export function useApiProvider() {
  const ctx = useContext(ApiProviderContext);
  if (!ctx) throw new Error("useApiProvider must be used within ApiProvider");
  return ctx;
}

export function ApiProviderSub1() { return null; }

export function ApiProviderSub2() { return null; }

export function ApiProviderSub3() { return null; }

export function ApiProviderSub4() { return null; }

export function ApiProviderSub5() { return null; }

export function ApiProviderSub6() { return null; }

export function ApiProviderSub7() { return null; }

export function ApiProviderSub8() { return null; }

export function ApiProviderSub9() { return null; }

export function ApiProviderSub10() { return null; }
