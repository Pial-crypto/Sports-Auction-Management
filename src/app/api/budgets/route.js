// src/app/api/budgets/route.js
import { withHandler, jsonBody } from "@/lib/api-handler.js";
import { requireAuth } from "@/lib/auth-guard.js";
import { createBudget, listBudgets, addExpense, addIncome, getSummary } from "@/lib/budget-service.js";

export const GET = withHandler(async (req) => {
  const user = requireAuth(req);
  const { searchParams } = new URL(req.url);
  if (searchParams.get("id")) {
    return { body: { summary: getSummary(searchParams.get("id")) }, status: 200 };
  }
  const budgets = listBudgets({
    ownerId: searchParams.get("ownerId") || undefined,
    ownerType: searchParams.get("ownerType") || undefined,
  });
  return { body: { budgets }, status: 200 };
});

export const POST = withHandler(async (req) => {
  const user = requireAuth(req, { roles: ["admin", "organizer", "manager"] });
  const body = await jsonBody(req);
  if (body.action === "expense") {
    const result = addExpense(body.budgetId, body.expense || body);
    return { body: result, status: 200 };
  }
  if (body.action === "income") {
    const result = addIncome(body.budgetId, body.income || body);
    return { body: result, status: 200 };
  }
  const budget = createBudget({ ...body, createdBy: user.id || user.email });
  return { body: { budget }, status: 201 };
});
