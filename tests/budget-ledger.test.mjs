import { test } from "node:test";
import assert from "node:assert/strict";
import { createLedger, recordExpense, recordIncome, canAfford, reconcile } from "../src/lib/budget-ledger.js";

test("createLedger", () => {
  const l = createLedger(100);
  assert.equal(l.budget, 100);
  assert.equal(l.spent, 0);
});

test("recordExpense reduces remaining", () => {
  const l = createLedger(100);
  const tx = recordExpense(l, { amount: 30, category: "player" });
  assert.equal(tx.balanceAfter, 70);
  assert.equal(l.spent, 30);
});

test("canAfford false when insufficient", () => {
  const l = createLedger(100);
  assert.equal(canAfford(l, 200), false);
});

test("recordIncome increases budget", () => {
  const l = createLedger(100);
  recordIncome(l, { amount: 50 });
  assert.equal(l.budget, 150);
});

test("reconcile consistent", () => {
  const l = createLedger(100);
  recordExpense(l, { amount: 20 });
  const r = reconcile(l);
  assert.equal(r.consistent, true);
  assert.equal(r.remaining, 80);
});
