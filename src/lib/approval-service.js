// src/lib/approval-service.js
import { ValidationError, NotFoundError, ConflictError } from "./errors.js";

const requests = new Map();
const approvals = new Map();

export function submitRequest(input) {
  if (!input?.type) throw new ValidationError("Request type is required");
  if (!input?.requesterId) throw new ValidationError("requesterId is required");
  const id = input.id || `req_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const record = {
    id,
    type: input.type,
    requesterId: input.requesterId,
    requesterName: input.requesterName || null,
    targetId: input.targetId || null,
    payload: input.payload || {},
    status: "pending",
    reason: null,
    reviewerId: null,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  requests.set(id, record);
  return record;
}

export function getRequest(id) {
  const r = requests.get(id);
  if (!r) throw new NotFoundError("Request", id);
  return r;
}

export function listRequests({ status, type, requesterId } = {}) {
  return [...requests.values()].filter((r) => {
    if (status && r.status !== status) return false;
    if (type && r.type !== type) return false;
    if (requesterId && r.requesterId !== requesterId) return false;
    return true;
  });
}

export function approveRequest(id, { reviewerId, note } = {}) {
  const r = getRequest(id);
  if (r.status !== "pending") throw new ConflictError("Request is not pending");
  r.status = "approved";
  r.reviewerId = reviewerId || null;
  r.reviewNote = note || null;
  r.updatedAt = new Date().toISOString();
  const approval = {
    id: `appr_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    requestId: id,
    reviewerId: reviewerId || null,
    decision: "approved",
    note: note || null,
    createdAt: new Date().toISOString(),
  };
  approvals.set(approval.id, approval);
  requests.set(id, r);
  return { request: r, approval };
}

export function rejectRequest(id, { reviewerId, reason } = {}) {
  const r = getRequest(id);
  if (r.status !== "pending") throw new ConflictError("Request is not pending");
  r.status = "rejected";
  r.reviewerId = reviewerId || null;
  r.reason = reason || null;
  r.updatedAt = new Date().toISOString();
  const approval = {
    id: `appr_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    requestId: id,
    reviewerId: reviewerId || null,
    decision: "rejected",
    note: reason || null,
    createdAt: new Date().toISOString(),
  };
  approvals.set(approval.id, approval);
  requests.set(id, r);
  return { request: r, approval };
}

export function getApprovals(requestId) {
  return [...approvals.values()].filter((a) => a.requestId === requestId);
}

export function resetApprovalStore() {
  requests.clear();
  approvals.clear();
}
