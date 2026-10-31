// src/app/api/players/route.js
import { withHandler, jsonBody } from "@/lib/api-handler.js";
import { requireAuth } from "@/lib/auth-guard.js";
import { createPlayer, listPlayers } from "@/lib/player-service.js";
import { paginate, parsePaginationParams } from "@/lib/pagination.js";

export const GET = withHandler(async (req) => {
  requireAuth(req);
  const { searchParams } = new URL(req.url);
  const { page, pageSize } = parsePaginationParams(searchParams);
  const players = listPlayers({
    teamId: searchParams.get("teamId") || undefined,
    tournamentId: searchParams.get("tournamentId") || undefined,
    position: searchParams.get("position") || undefined,
  });
  return { body: paginate(players, { page, pageSize }), status: 200 };
});

export const POST = withHandler(async (req) => {
  const user = requireAuth(req, { roles: ["admin", "organizer", "manager"] });
  const body = await jsonBody(req);
  const player = createPlayer({ ...body, createdBy: user.id || user.email });
  return { body: { player }, status: 201 };
});
