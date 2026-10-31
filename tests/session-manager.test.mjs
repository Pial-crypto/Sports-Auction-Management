import { test } from "node:test";
import assert from "node:assert/strict";
import { createSession, getSession, setSessionData, destroySession, pruneExpired, resetSessionStore } from "../src/lib/session-manager.js";

test("create and get session", () => {
  resetSessionStore();
  const s = createSession({ userId: "u1", ttlMs: 1000 });
  assert.equal(getSession(s.id).userId, "u1");
});

test("set data and destroy", () => {
  resetSessionStore();
  const s = createSession({ userId: "u2" });
  setSessionData(s.id, "foo", 42);
  assert.equal(getSession(s.id).data.foo, 42);
  destroySession(s.id);
  assert.throws(() => getSession(s.id));
});

test("prune expired", async () => {
  resetSessionStore();
  createSession({ userId: "u3", ttlMs: 1 });
  await new Promise((r) => setTimeout(r, 5));
  const r = pruneExpired();
  assert.equal(r.removed, 1);
});
