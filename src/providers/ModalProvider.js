// src/providers/ModalProvider.js
"use client";
import React, { createContext, useContext, useState, useCallback } from "react";

const ModalProviderContext = createContext(null);

export function ModalProvider({ children }) {
  const [state, setState] = useState(null);
  const value = { state, setState };
  return (
    <ModalProviderContext.Provider value={value}>
      {children}
    </ModalProviderContext.Provider>
  );
}

export function useModalProvider() {
  const ctx = useContext(ModalProviderContext);
  if (!ctx) throw new Error("useModalProvider must be used within ModalProvider");
  return ctx;
}

export function ModalProviderSub1() { return null; }

export function ModalProviderSub2() { return null; }

export function ModalProviderSub3() { return null; }

export function ModalProviderSub4() { return null; }

export function ModalProviderSub5() { return null; }

export function ModalProviderSub6() { return null; }

export function ModalProviderSub7() { return null; }

export function ModalProviderSub8() { return null; }

export function ModalProviderSub9() { return null; }

export function ModalProviderSub10() { return null; }
