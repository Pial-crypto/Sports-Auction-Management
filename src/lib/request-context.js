// src/lib/request-context.js
import { createCorrelationId } from "./logger.js";

export class RequestContext {
  constructor(req) {
    this.correlationId = req?.headers?.get?.("x-correlation-id") || createCorrelationId();
    this.method = req?.method || "GET";
    this.url = req?.url || "";
    this.startedAt = Date.now();
    this.user = null;
    this.metadata = {};
  }

  setUser(user) { this.user = user; return this; }
  set(key, value) { this.metadata[key] = value; return this; }
  get(key) { return this.metadata[key]; }
  elapsed() { return Date.now() - this.startedAt; }
  toJSON() {
    return {
      correlationId: this.correlationId,
      method: this.method,
      url: this.url,
      userId: this.user?.id || this.user?.email || null,
      elapsedMs: this.elapsed(),
      metadata: this.metadata,
    };
  }
}

export function createRequestContext(req) {
  return new RequestContext(req);
}
