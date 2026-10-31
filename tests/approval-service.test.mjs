import { test } from "node:test";
import assert from "node:assert/strict";
import { submitRequest, approveRequest, rejectRequest, listRequests, resetApprovalStore } from "../src/lib/approval-service.js";

test("submit and approve", () => {
  resetApprovalStore();
  const r = submitRequest({ type: "join", requesterId: "u1" });
  const res = approveRequest(r.id, { reviewerId: "admin" });
  assert.equal(res.request.status, "approved");
});

test("reject request", () => {
  resetApprovalStore();
  const r = submitRequest({ type: "join", requesterId: "u2" });
  const res = rejectRequest(r.id, { reviewerId: "admin", reason: "no" });
  assert.equal(res.request.status, "rejected");
});

test("list by status", () => {
  resetApprovalStore();
  submitRequest({ type: "join", requesterId: "u3" });
  assert.equal(listRequests({ status: "pending" }).length, 1);
});
