// src/hooks/advanced/useFile.js
"use client";
import { useState, useEffect, useCallback, useMemo } from "react";

export function useFile() {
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

export function useuseFileSub1() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useuseFileSub2() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useuseFileSub3() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useuseFileSub4() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useuseFileSub5() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useuseFileSub6() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useuseFileSub7() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}
