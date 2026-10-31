// src/app/api/tournaments/route.js
import { withHandler, jsonBody } from "@/lib/api-handler.js";
import { requireAuth } from "@/lib/auth-guard.js";
import { createTournament, listTournaments } from "@/lib/tournament-service.js";

export const GET = withHandler(async (req) => {
  requireAuth(req);
  const { searchParams } = new URL(req.url);
  const status = searchParams.get("status") || undefined;
  const sport = searchParams.get("sport") || undefined;
  return { body: { tournaments: listTournaments({ status, sport }) }, status: 200 };
});

export const POST = withHandler(async (req) => {
  const user = requireAuth(req, { roles: ["admin", "organizer"] });
  const body = await jsonBody(req);
  const t = createTournament({ ...body, createdBy: user.id || user.email });
  return { body: { tournament: t }, status: 201 };
});
