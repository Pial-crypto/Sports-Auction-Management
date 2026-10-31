// src/providers/NotificationProvider.js
"use client";
import React, { createContext, useContext, useState, useCallback } from "react";

const NotificationProviderContext = createContext(null);

export function NotificationProvider({ children }) {
  const [state, setState] = useState(null);
  const value = { state, setState };
  return (
    <NotificationProviderContext.Provider value={value}>
      {children}
    </NotificationProviderContext.Provider>
  );
}

export function useNotificationProvider() {
  const ctx = useContext(NotificationProviderContext);
  if (!ctx) throw new Error("useNotificationProvider must be used within NotificationProvider");
  return ctx;
}

export function NotificationProviderSub1() { return null; }

export function NotificationProviderSub2() { return null; }

export function NotificationProviderSub3() { return null; }

export function NotificationProviderSub4() { return null; }

export function NotificationProviderSub5() { return null; }

export function NotificationProviderSub6() { return null; }

export function NotificationProviderSub7() { return null; }

export function NotificationProviderSub8() { return null; }

export function NotificationProviderSub9() { return null; }

export function NotificationProviderSub10() { return null; }
