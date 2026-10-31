// src/lib/budget-ledger.js
import { ValidationError } from "./errors.js";

export function createLedger(initialBudget = 0) {
  if (!Number.isFinite(initialBudget) || initialBudget < 0) throw new ValidationError("Initial budget must be non-negative");
  return { budget: initialBudget, spent: 0, transactions: [] };
}

export function canAfford(ledger, amount) {
  if (!ledger) throw new ValidationError("Ledger required");
  if (!Number.isFinite(amount) || amount <= 0) return false;
  return ledger.budget - ledger.spent >= amount;
}

export function recordExpense(ledger, { amount, category, description, reference }) {
  if (!ledger) throw new ValidationError("Ledger required");
  if (!Number.isFinite(amount) || amount <= 0) throw new ValidationError("Amount must be positive");
  if (!canAfford(ledger, amount)) throw new ValidationError("Insufficient budget");
  const tx = {
    id: `tx_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    type: "expense",
    amount,
    category: category || "general",
    description: description || "",
    reference: reference || null,
    balanceAfter: ledger.budget - ledger.spent - amount,
    createdAt: new Date().toISOString(),
  };
  ledger.spent += amount;
  ledger.transactions.push(tx);
  return tx;
}

export function recordIncome(ledger, { amount, category, description, reference }) {
  if (!ledger) throw new ValidationError("Ledger required");
  if (!Number.isFinite(amount) || amount <= 0) throw new ValidationError("Amount must be positive");
  const tx = {
    id: `tx_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    type: "income",
    amount,
    category: category || "general",
    description: description || "",
    reference: reference || null,
    balanceAfter: ledger.budget - ledger.spent + amount,
    createdAt: new Date().toISOString(),
  };
  ledger.budget += amount;
  ledger.transactions.push(tx);
  return tx;
}

export function reconcile(ledger) {
  const income = ledger.transactions.filter((t) => t.type === "income").reduce((s, t) => s + t.amount, 0);
  const expense = ledger.transactions.filter((t) => t.type === "expense").reduce((s, t) => s + t.amount, 0);
  const expectedSpent = expense;
  const expectedBudget = (ledger.budget - income + expense) ; // not exact; use stored
  return {
    totalIncome: income,
    totalExpense: expense,
    remaining: ledger.budget - ledger.spent,
    transactionCount: ledger.transactions.length,
    consistent: ledger.spent === expectedSpent,
  };
}

export function summarizeByCategory(ledger) {
  const map = {};
  for (const t of ledger.transactions) {
    if (!map[t.category]) map[t.category] = { income: 0, expense: 0 };
    if (t.type === "income") map[t.category].income += t.amount;
    else map[t.category].expense += t.amount;
  }
  return map;
}

