// src/app/api/approvals/route.js
import { withHandler, jsonBody } from "@/lib/api-handler.js";
import { requireAuth } from "@/lib/auth-guard.js";
import { submitRequest, listRequests, approveRequest, rejectRequest } from "@/lib/approval-service.js";

export const GET = withHandler(async (req) => {
  const user = requireAuth(req);
  const { searchParams } = new URL(req.url);
  const requests = listRequests({
    status: searchParams.get("status") || undefined,
    type: searchParams.get("type") || undefined,
    requesterId: searchParams.get("requesterId") || user.id,
  });
  return { body: { requests }, status: 200 };
});

export const POST = withHandler(async (req) => {
  const user = requireAuth(req);
  const body = await jsonBody(req);
  if (body.action === "approve") {
    const result = approveRequest(body.requestId, { reviewerId: user.id || user.email, note: body.note });
    return { body: result, status: 200 };
  }
  if (body.action === "reject") {
    const result = rejectRequest(body.requestId, { reviewerId: user.id || user.email, reason: body.reason });
    return { body: result, status: 200 };
  }
  const request = submitRequest({ ...body, requesterId: body.requesterId || user.id || user.email });
  return { body: { request }, status: 201 };
});
