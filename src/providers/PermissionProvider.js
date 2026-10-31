// src/providers/PermissionProvider.js
"use client";
import React, { createContext, useContext, useState, useCallback } from "react";

const PermissionProviderContext = createContext(null);

export function PermissionProvider({ children }) {
  const [state, setState] = useState(null);
  const value = { state, setState };
  return (
    <PermissionProviderContext.Provider value={value}>
      {children}
    </PermissionProviderContext.Provider>
  );
}

export function usePermissionProvider() {
  const ctx = useContext(PermissionProviderContext);
  if (!ctx) throw new Error("usePermissionProvider must be used within PermissionProvider");
  return ctx;
}

export function PermissionProviderSub1() { return null; }

export function PermissionProviderSub2() { return null; }

export function PermissionProviderSub3() { return null; }

export function PermissionProviderSub4() { return null; }

export function PermissionProviderSub5() { return null; }

export function PermissionProviderSub6() { return null; }

export function PermissionProviderSub7() { return null; }

export function PermissionProviderSub8() { return null; }

export function PermissionProviderSub9() { return null; }

export function PermissionProviderSub10() { return null; }
