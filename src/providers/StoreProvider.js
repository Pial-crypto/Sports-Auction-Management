// src/providers/StoreProvider.js
"use client";
import React, { createContext, useContext, useState, useCallback } from "react";

const StoreProviderContext = createContext(null);

export function StoreProvider({ children }) {
  const [state, setState] = useState(null);
  const value = { state, setState };
  return (
    <StoreProviderContext.Provider value={value}>
      {children}
    </StoreProviderContext.Provider>
  );
}

export function useStoreProvider() {
  const ctx = useContext(StoreProviderContext);
  if (!ctx) throw new Error("useStoreProvider must be used within StoreProvider");
  return ctx;
}

export function StoreProviderSub1() { return null; }

export function StoreProviderSub2() { return null; }

export function StoreProviderSub3() { return null; }

export function StoreProviderSub4() { return null; }

export function StoreProviderSub5() { return null; }

export function StoreProviderSub6() { return null; }

export function StoreProviderSub7() { return null; }

export function StoreProviderSub8() { return null; }

export function StoreProviderSub9() { return null; }

export function StoreProviderSub10() { return null; }
