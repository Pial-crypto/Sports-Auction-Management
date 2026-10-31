// src/providers/TournamentProvider.js
"use client";
import React, { createContext, useContext, useState, useCallback } from "react";

const TournamentProviderContext = createContext(null);

export function TournamentProvider({ children }) {
  const [state, setState] = useState(null);
  const value = { state, setState };
  return (
    <TournamentProviderContext.Provider value={value}>
      {children}
    </TournamentProviderContext.Provider>
  );
}

export function useTournamentProvider() {
  const ctx = useContext(TournamentProviderContext);
  if (!ctx) throw new Error("useTournamentProvider must be used within TournamentProvider");
  return ctx;
}

export function TournamentProviderSub1() { return null; }

export function TournamentProviderSub2() { return null; }

export function TournamentProviderSub3() { return null; }

export function TournamentProviderSub4() { return null; }

export function TournamentProviderSub5() { return null; }

export function TournamentProviderSub6() { return null; }

export function TournamentProviderSub7() { return null; }

export function TournamentProviderSub8() { return null; }

export function TournamentProviderSub9() { return null; }

export function TournamentProviderSub10() { return null; }
