// src/lib/budget-service.js
import { ValidationError, NotFoundError } from "./errors.js";
import { createLedger, recordExpense, recordIncome, reconcile, summarizeByCategory } from "./budget-ledger.js";

const budgets = new Map();

export function createBudget(input) {
  if (!input?.ownerId) throw new ValidationError("ownerId is required");
  const id = input.id || `bud_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const ledger = createLedger(Number(input.initialAmount || 0));
  const record = {
    id,
    ownerId: input.ownerId,
    ownerType: input.ownerType || "tournament",
    currency: input.currency || "USD",
    ledger,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  budgets.set(id, record);
  return record;
}

export function getBudget(id) {
  const b = budgets.get(id);
  if (!b) throw new NotFoundError("Budget", id);
  return b;
}

export function listBudgets({ ownerId, ownerType } = {}) {
  return [...budgets.values()].filter((b) => {
    if (ownerId && b.ownerId !== ownerId) return false;
    if (ownerType && b.ownerType !== ownerType) return false;
    return true;
  });
}

export function addExpense(id, expense) {
  const b = getBudget(id);
  const tx = recordExpense(b.ledger, expense);
  b.updatedAt = new Date().toISOString();
  budgets.set(id, b);
  return { budget: b, transaction: tx };
}

export function addIncome(id, income) {
  const b = getBudget(id);
  const tx = recordIncome(b.ledger, income);
  b.updatedAt = new Date().toISOString();
  budgets.set(id, b);
  return { budget: b, transaction: tx };
}

export function getSummary(id) {
  const b = getBudget(id);
  return {
    id: b.id,
    ownerId: b.ownerId,
    remaining: b.ledger.budget - b.ledger.spent,
    totalBudget: b.ledger.budget,
    totalSpent: b.ledger.spent,
    reconciliation: reconcile(b.ledger),
    byCategory: summarizeByCategory(b.ledger),
  };
}

export function resetBudgetStore() {
  budgets.clear();
}
