// src/providers/ToastProvider.js
"use client";
import React, { createContext, useContext, useState, useCallback } from "react";

const ToastProviderContext = createContext(null);

export function ToastProvider({ children }) {
  const [state, setState] = useState(null);
  const value = { state, setState };
  return (
    <ToastProviderContext.Provider value={value}>
      {children}
    </ToastProviderContext.Provider>
  );
}

export function useToastProvider() {
  const ctx = useContext(ToastProviderContext);
  if (!ctx) throw new Error("useToastProvider must be used within ToastProvider");
  return ctx;
}

export function ToastProviderSub1() { return null; }

export function ToastProviderSub2() { return null; }

export function ToastProviderSub3() { return null; }

export function ToastProviderSub4() { return null; }

export function ToastProviderSub5() { return null; }

export function ToastProviderSub6() { return null; }

export function ToastProviderSub7() { return null; }

export function ToastProviderSub8() { return null; }

export function ToastProviderSub9() { return null; }

export function ToastProviderSub10() { return null; }
