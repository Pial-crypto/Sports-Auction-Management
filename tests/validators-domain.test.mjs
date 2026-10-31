import { test } from "node:test";
import assert from "node:assert/strict";
import { validateTournamentInput, validatePlayerInput, validateBidInput } from "../src/lib/validators-domain.js";

test("validateTournamentInput valid", () => {
  const r = validateTournamentInput({ name: "T", budget: 100 });
  assert.equal(r.valid, true);
});

test("validateTournamentInput invalid budget", () => {
  const r = validateTournamentInput({ name: "T", budget: -5 });
  assert.equal(r.valid, false);
});

test("validatePlayerInput age", () => {
  const r = validatePlayerInput({ name: "P", age: 0 });
  assert.equal(r.valid, false);
});

test("validateBidInput", () => {
  const r = validateBidInput({ bidAmount: 10, bidder: "u" });
  assert.equal(r.valid, true);
  const r2 = validateBidInput({ bidAmount: 0, bidder: "u" });
  assert.equal(r2.valid, false);
});
