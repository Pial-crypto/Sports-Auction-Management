// src/providers/I18nProvider.js
"use client";
import React, { createContext, useContext, useState, useCallback } from "react";

const I18nProviderContext = createContext(null);

export function I18nProvider({ children }) {
  const [state, setState] = useState(null);
  const value = { state, setState };
  return (
    <I18nProviderContext.Provider value={value}>
      {children}
    </I18nProviderContext.Provider>
  );
}

export function useI18nProvider() {
  const ctx = useContext(I18nProviderContext);
  if (!ctx) throw new Error("useI18nProvider must be used within I18nProvider");
  return ctx;
}

export function I18nProviderSub1() { return null; }

export function I18nProviderSub2() { return null; }

export function I18nProviderSub3() { return null; }

export function I18nProviderSub4() { return null; }

export function I18nProviderSub5() { return null; }

export function I18nProviderSub6() { return null; }

export function I18nProviderSub7() { return null; }

export function I18nProviderSub8() { return null; }

export function I18nProviderSub9() { return null; }

export function I18nProviderSub10() { return null; }
