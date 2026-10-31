// src/hooks/advanced/useTournament.js
"use client";
import { useState, useEffect, useCallback, useMemo } from "react";

export function useTournament() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const fetch = useCallback(async (params) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`/api/${name.toLowerCase().replace("use", "")}`, { method: "POST", body: JSON.stringify(params) });
      const json = await res.json();
      setData(json);
      return json;
    } catch (err) {
      setError(err?.message || "Unknown error");
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setData(null);
    setError(null);
    setLoading(false);
  }, []);

  const memoizedData = useMemo(() => data, [data]);

  useEffect(() => {
    // auto-fetch on mount if needed
  }, []);

  return { data: memoizedData, loading, error, fetch, reset };
}

export function useuseTournamentSub1() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useuseTournamentSub2() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useuseTournamentSub3() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useuseTournamentSub4() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useuseTournamentSub5() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useuseTournamentSub6() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useuseTournamentSub7() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}
