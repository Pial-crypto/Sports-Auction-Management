import { test } from "node:test";
import assert from "node:assert/strict";
import { createBudget, addExpense, addIncome, getSummary, resetBudgetStore } from "../src/lib/budget-service.js";

test("create budget and expense", () => {
  resetBudgetStore();
  const b = createBudget({ ownerId: "t1", initialAmount: 100 });
  const r = addExpense(b.id, { amount: 30, category: "player" });
  assert.equal(r.transaction.balanceAfter, 70);
});

test("income and summary", () => {
  resetBudgetStore();
  const b = createBudget({ ownerId: "t2", initialAmount: 100 });
  addIncome(b.id, { amount: 50 });
  const s = getSummary(b.id);
  assert.equal(s.totalBudget, 150);
  assert.equal(s.remaining, 150);
});
