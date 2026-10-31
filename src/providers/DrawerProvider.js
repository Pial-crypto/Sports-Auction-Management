// src/providers/DrawerProvider.js
"use client";
import React, { createContext, useContext, useState, useCallback } from "react";

const DrawerProviderContext = createContext(null);

export function DrawerProvider({ children }) {
  const [state, setState] = useState(null);
  const value = { state, setState };
  return (
    <DrawerProviderContext.Provider value={value}>
      {children}
    </DrawerProviderContext.Provider>
  );
}

export function useDrawerProvider() {
  const ctx = useContext(DrawerProviderContext);
  if (!ctx) throw new Error("useDrawerProvider must be used within DrawerProvider");
  return ctx;
}

export function DrawerProviderSub1() { return null; }

export function DrawerProviderSub2() { return null; }

export function DrawerProviderSub3() { return null; }

export function DrawerProviderSub4() { return null; }

export function DrawerProviderSub5() { return null; }

export function DrawerProviderSub6() { return null; }

export function DrawerProviderSub7() { return null; }

export function DrawerProviderSub8() { return null; }

export function DrawerProviderSub9() { return null; }

export function DrawerProviderSub10() { return null; }
