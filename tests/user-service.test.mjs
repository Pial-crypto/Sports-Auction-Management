import { test } from "node:test";
import assert from "node:assert/strict";
import { createUser, getUserByEmail, listUsers, deactivateUser, resetUserStore } from "../src/lib/user-service.js";

test("create user and lookup", () => {
  resetUserStore();
  const u = createUser({ name: "Pial", email: "p@test.com", role: "admin" });
  assert.equal(getUserByEmail("p@test.com").id, u.id);
});

test("list and deactivate", () => {
  resetUserStore();
  const u = createUser({ name: "A", email: "a@test.com" });
  deactivateUser(u.id);
  assert.equal(listUsers({ active: false }).length, 1);
});
