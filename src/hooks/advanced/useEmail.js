// src/hooks/advanced/useEmail.js
"use client";
import { useState, useEffect, useCallback, useMemo } from "react";

export function useEmail() {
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

export function useuseEmailSub1() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useuseEmailSub2() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useuseEmailSub3() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useuseEmailSub4() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useuseEmailSub5() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useuseEmailSub6() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useuseEmailSub7() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}
