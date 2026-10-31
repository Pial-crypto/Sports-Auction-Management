// src/lib/player-service.js
import { ValidationError, NotFoundError, ConflictError } from "./errors.js";
import { estimateMarketValue } from "./player-market.js";

const players = new Map();

export function createPlayer(input) {
  if (!input?.name) throw new ValidationError("Player name is required");
  const id = input.id || `pl_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  if (players.has(id)) throw new ConflictError("Player already exists", { id });
  const record = {
    id,
    name: input.name,
    position: input.position || "allrounder",
    age: input.age != null ? Number(input.age) : null,
    basePrice: Number(input.basePrice || 0),
    teamId: input.teamId || null,
    tournamentId: input.tournamentId || null,
    stats: input.stats || {},
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  players.set(id, record);
  return record;
}

export function getPlayer(id) {
  const p = players.get(id);
  if (!p) throw new NotFoundError("Player", id);
  return p;
}

export function listPlayers({ teamId, tournamentId, position } = {}) {
  return [...players.values()].filter((p) => {
    if (teamId && p.teamId !== teamId) return false;
    if (tournamentId && p.tournamentId !== tournamentId) return false;
    if (position && p.position !== position) return false;
    return true;
  });
}

export function updatePlayer(id, patch) {
  const p = getPlayer(id);
  const updated = { ...p, ...patch, id: p.id, updatedAt: new Date().toISOString() };
  players.set(id, updated);
  return updated;
}

export function deletePlayer(id) {
  if (!players.has(id)) throw new NotFoundError("Player", id);
  players.delete(id);
  return { deleted: true, id };
}

export function assignTeam(id, teamId) {
  const p = getPlayer(id);
  p.teamId = teamId;
  p.updatedAt = new Date().toISOString();
  players.set(id, p);
  return p;
}

export function topPlayersByValue(limit = 10) {
  return [...players.values()]
    .map((p) => ({ ...p, marketValue: estimateMarketValue(p, { performance: p.stats }) }))
    .sort((a, b) => b.marketValue - a.marketValue)
    .slice(0, limit);
}

export function resetPlayerStore() {
  players.clear();
}
