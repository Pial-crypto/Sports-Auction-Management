// src/lib/audit-log.js
import { getLogger } from "./logger.js";

const logger = getLogger({ component: "audit" });

const EVENTS = new Set([
  "auth.login", "auth.logout", "auth.failed",
  "user.create", "user.update", "user.delete",
  "tournament.create", "tournament.update", "tournament.delete",
  "auction.start", "auction.bid", "auction.end",
  "budget.update", "backup.run", "backup.restore",
]);

export function recordAuditEvent({ actor, action, resource, resourceId, metadata = {}, ip }) {
  if (!EVENTS.has(action)) {
    // Allow custom events but tag them.
    logger.debug("audit.unknown_action", { action });
  }
  const entry = {
    timestamp: new Date().toISOString(),
    actor: actor || "anonymous",
    action,
    resource: resource || null,
    resourceId: resourceId || null,
    ip: ip || null,
    metadata,
  };
  logger.info("audit.event", entry);
  return entry;
}

export function auditMiddleware(action, resourceResolver) {
  return async (req, handler) => {
    const result = await handler(req);
    try {
      const actor = req?.user?.id || req?.user?.email || "anonymous";
      const ip = req?.headers?.get?.("x-forwarded-for") || null;
      const resource = typeof resourceResolver === "function" ? resourceResolver(req, result) : resourceResolver;
      recordAuditEvent({ actor, action, resource: resource?.resource, resourceId: resource?.id, ip });
    } catch (e) {
      logger.warn("audit.record_failed", { error: e?.message });
    }
    return result;
  };
}

