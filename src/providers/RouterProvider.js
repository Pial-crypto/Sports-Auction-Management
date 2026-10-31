// src/providers/RouterProvider.js
"use client";
import React, { createContext, useContext, useState, useCallback } from "react";

const RouterProviderContext = createContext(null);

export function RouterProvider({ children }) {
  const [state, setState] = useState(null);
  const value = { state, setState };
  return (
    <RouterProviderContext.Provider value={value}>
      {children}
    </RouterProviderContext.Provider>
  );
}

export function useRouterProvider() {
  const ctx = useContext(RouterProviderContext);
  if (!ctx) throw new Error("useRouterProvider must be used within RouterProvider");
  return ctx;
}

export function RouterProviderSub1() { return null; }

export function RouterProviderSub2() { return null; }

export function RouterProviderSub3() { return null; }

export function RouterProviderSub4() { return null; }

export function RouterProviderSub5() { return null; }

export function RouterProviderSub6() { return null; }

export function RouterProviderSub7() { return null; }

export function RouterProviderSub8() { return null; }

export function RouterProviderSub9() { return null; }

export function RouterProviderSub10() { return null; }
