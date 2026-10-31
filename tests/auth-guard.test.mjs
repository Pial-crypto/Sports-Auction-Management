import { test } from "node:test";
import assert from "node:assert/strict";
import { signAccessToken, verifyAccessToken, extractBearerToken } from "../src/lib/auth-guard.js";

test("sign and verify token", () => {
  const token = signAccessToken({ id: "u1", role: "admin" }, { secret: "secretsecretsecret" });
  const payload = verifyAccessToken(token, "secretsecretsecret");
  assert.equal(payload.id, "u1");
  assert.equal(payload.role, "admin");
});

test("verifyAccessToken throws on bad token", () => {
  assert.throws(() => verifyAccessToken("bad", "secretsecretsecret"));
});

test("extractBearerToken", () => {
  const req = { headers: { get: (k) => (k.toLowerCase() === "authorization" ? "Bearer abc123" : null) } };
  assert.equal(extractBearerToken(req), "abc123");
});
