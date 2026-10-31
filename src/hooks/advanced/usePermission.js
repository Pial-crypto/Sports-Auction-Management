// src/hooks/advanced/usePermission.js
"use client";
import { useState, useEffect, useCallback, useMemo } from "react";

export function usePermission() {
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

export function useusePermissionSub1() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useusePermissionSub2() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useusePermissionSub3() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useusePermissionSub4() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useusePermissionSub5() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useusePermissionSub6() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useusePermissionSub7() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}
