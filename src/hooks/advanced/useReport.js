// src/hooks/advanced/useReport.js
"use client";
import { useState, useEffect, useCallback, useMemo } from "react";

export function useReport() {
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

export function useuseReportSub1() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useuseReportSub2() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useuseReportSub3() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useuseReportSub4() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useuseReportSub5() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useuseReportSub6() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}

export function useuseReportSub7() {
  const [value, setValue] = useState(null);
  return { value, setValue };
}
