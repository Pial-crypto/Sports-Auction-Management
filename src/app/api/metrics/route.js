// src/app/api/metrics/route.js
import { withHandler } from "@/lib/api-handler.js";
import { getMetricsSnapshot } from "@/lib/metrics.js";
import { requireAuth } from "@/lib/auth-guard.js";

export const GET = withHandler(async (req) => {
  requireAuth(req, { roles: ["admin"] });
  return { body: getMetricsSnapshot(), status: 200 };
});
