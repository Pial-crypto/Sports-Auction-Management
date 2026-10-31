// src/providers/AuthProvider.js
"use client";
import React, { createContext, useContext, useState, useCallback } from "react";

const AuthProviderContext = createContext(null);

export function AuthProvider({ children }) {
  const [state, setState] = useState(null);
  const value = { state, setState };
  return (
    <AuthProviderContext.Provider value={value}>
      {children}
    </AuthProviderContext.Provider>
  );
}

export function useAuthProvider() {
  const ctx = useContext(AuthProviderContext);
  if (!ctx) throw new Error("useAuthProvider must be used within AuthProvider");
  return ctx;
}

export function AuthProviderSub1() { return null; }

export function AuthProviderSub2() { return null; }

export function AuthProviderSub3() { return null; }

export function AuthProviderSub4() { return null; }

export function AuthProviderSub5() { return null; }

export function AuthProviderSub6() { return null; }

export function AuthProviderSub7() { return null; }

export function AuthProviderSub8() { return null; }

export function AuthProviderSub9() { return null; }

export function AuthProviderSub10() { return null; }
