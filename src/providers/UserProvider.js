// src/providers/UserProvider.js
"use client";
import React, { createContext, useContext, useState, useCallback } from "react";

const UserProviderContext = createContext(null);

export function UserProvider({ children }) {
  const [state, setState] = useState(null);
  const value = { state, setState };
  return (
    <UserProviderContext.Provider value={value}>
      {children}
    </UserProviderContext.Provider>
  );
}

export function useUserProvider() {
  const ctx = useContext(UserProviderContext);
  if (!ctx) throw new Error("useUserProvider must be used within UserProvider");
  return ctx;
}

export function UserProviderSub1() { return null; }

export function UserProviderSub2() { return null; }

export function UserProviderSub3() { return null; }

export function UserProviderSub4() { return null; }

export function UserProviderSub5() { return null; }

export function UserProviderSub6() { return null; }

export function UserProviderSub7() { return null; }

export function UserProviderSub8() { return null; }

export function UserProviderSub9() { return null; }

export function UserProviderSub10() { return null; }
