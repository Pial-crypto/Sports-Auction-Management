// src/providers/SessionProvider.js
"use client";
import React, { createContext, useContext, useState, useCallback } from "react";

const SessionProviderContext = createContext(null);

export function SessionProvider({ children }) {
  const [state, setState] = useState(null);
  const value = { state, setState };
  return (
    <SessionProviderContext.Provider value={value}>
      {children}
    </SessionProviderContext.Provider>
  );
}

export function useSessionProvider() {
  const ctx = useContext(SessionProviderContext);
  if (!ctx) throw new Error("useSessionProvider must be used within SessionProvider");
  return ctx;
}

export function SessionProviderSub1() { return null; }

export function SessionProviderSub2() { return null; }

export function SessionProviderSub3() { return null; }

export function SessionProviderSub4() { return null; }

export function SessionProviderSub5() { return null; }

export function SessionProviderSub6() { return null; }

export function SessionProviderSub7() { return null; }

export function SessionProviderSub8() { return null; }

export function SessionProviderSub9() { return null; }

export function SessionProviderSub10() { return null; }
