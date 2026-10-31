// src/app/api/health/route.js
import { withHandler } from "@/lib/api-handler";

async function getHandler(req, { logger }) {
  const started = Date.now();
  const checks = {
    app: "ok",
    timestamp: new Date().toISOString(),
    uptimeSeconds: Math.round(process.uptime()),
  };
  logger.debug("health.check", { durationMs: Date.now() - started });
  return { body: { status: "healthy", checks }, status: 200 };
}

export const GET = withHandler(getHandler);

export const HEAD = withHandler(async () => ({ body: null, status: 204 }));

