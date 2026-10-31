// src/providers/ErrorProvider.js
"use client";
import React, { createContext, useContext, useState, useCallback } from "react";

const ErrorProviderContext = createContext(null);

export function ErrorProvider({ children }) {
  const [state, setState] = useState(null);
  const value = { state, setState };
  return (
    <ErrorProviderContext.Provider value={value}>
      {children}
    </ErrorProviderContext.Provider>
  );
}

export function useErrorProvider() {
  const ctx = useContext(ErrorProviderContext);
  if (!ctx) throw new Error("useErrorProvider must be used within ErrorProvider");
  return ctx;
}

export function ErrorProviderSub1() { return null; }

export function ErrorProviderSub2() { return null; }

export function ErrorProviderSub3() { return null; }

export function ErrorProviderSub4() { return null; }

export function ErrorProviderSub5() { return null; }

export function ErrorProviderSub6() { return null; }

export function ErrorProviderSub7() { return null; }

export function ErrorProviderSub8() { return null; }

export function ErrorProviderSub9() { return null; }

export function ErrorProviderSub10() { return null; }
