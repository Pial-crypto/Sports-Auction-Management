// src/lib/api-client.js
import { createCorrelationId } from "./logger.js";

export class ApiClient {
  constructor({ baseUrl = "", defaultHeaders = {}, timeout = 15000, retries = 1 } = {}) {
    this.baseUrl = baseUrl.replace(/\/$/, "");
    this.defaultHeaders = defaultHeaders;
    this.timeout = timeout;
    this.retries = retries;
  }

  async request(path, { method = "GET", body, headers = {}, signal } = {}) {
    const url = `${this.baseUrl}${path.startsWith("/") ? path : "/" + path}`;
    const correlationId = createCorrelationId();
    let attempt = 0;
    let lastError;
    while (attempt <= this.retries) {
      attempt += 1;
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), this.timeout);
      const combinedSignal = signal ? combineSignals(signal, controller.signal) : controller.signal;
      try {
        const res = await fetch(url, {
          method,
          headers: {
            "Content-Type": "application/json",
            "x-correlation-id": correlationId,
            ...this.defaultHeaders,
            ...headers,
          },
          body: body != null ? JSON.stringify(body) : undefined,
          signal: combinedSignal,
        });
        clearTimeout(timer);
        const text = await res.text();
        const data = text ? safeJson(text) : null;
        if (!res.ok) {
          const err = new Error(data?.error?.message || res.statusText || "Request failed");
          err.status = res.status;
          err.code = data?.error?.code;
          err.correlationId = data?.error?.correlationId || correlationId;
          throw err;
        }
        return data;
      } catch (err) {
        clearTimeout(timer);
        lastError = err;
        if (attempt > this.retries || isAbort(err)) throw err;
        await delay(200 * attempt);
      }
    }
    throw lastError;
  }

  get(path, opts) { return this.request(path, { ...opts, method: "GET" }); }
  post(path, body, opts) { return this.request(path, { ...opts, method: "POST", body }); }
  put(path, body, opts) { return this.request(path, { ...opts, method: "PUT", body }); }
  patch(path, body, opts) { return this.request(path, { ...opts, method: "PATCH", body }); }
  delete(path, opts) { return this.request(path, { ...opts, method: "DELETE" }); }
}

function safeJson(text) {
  try { return JSON.parse(text); } catch { return null; }
}
function delay(ms) { return new Promise((r) => setTimeout(r, ms)); }
function isAbort(err) { return err?.name === "AbortError"; }
function combineSignals(a, b) {
  const controller = new AbortController();
  const onAbort = () => controller.abort();
  if (a.aborted || b.aborted) controller.abort();
  a.addEventListener("abort", onAbort, { once: true });
  b.addEventListener("abort", onAbort, { once: true });
  return controller.signal;
}

export const apiClient = new ApiClient({ baseUrl: process.env.NEXT_PUBLIC_API_BASE_URL || "" });
export default apiClient;

