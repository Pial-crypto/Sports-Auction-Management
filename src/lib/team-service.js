// src/lib/team-service.js
import { ValidationError, NotFoundError, ConflictError } from "./errors.js";

const teams = new Map();

export function createTeam(input) {
  if (!input?.name) throw new ValidationError("Team name is required");
  const id = input.id || `team_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  if (teams.has(id)) throw new ConflictError("Team already exists", { id });
  const record = {
    id,
    name: input.name,
    tournamentId: input.tournamentId || null,
    managerId: input.managerId || null,
    description: input.description || null,
    budget: Number(input.budget || 0),
    players: [],
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  teams.set(id, record);
  return record;
}

export function getTeam(id) {
  const t = teams.get(id);
  if (!t) throw new NotFoundError("Team", id);
  return t;
}

export function listTeams({ tournamentId, managerId } = {}) {
  return [...teams.values()].filter((t) => {
    if (tournamentId && t.tournamentId !== tournamentId) return false;
    if (managerId && t.managerId !== managerId) return false;
    return true;
  });
}

export function updateTeam(id, patch) {
  const t = getTeam(id);
  const updated = { ...t, ...patch, id: t.id, updatedAt: new Date().toISOString() };
  teams.set(id, updated);
  return updated;
}

export function deleteTeam(id) {
  if (!teams.has(id)) throw new NotFoundError("Team", id);
  teams.delete(id);
  return { deleted: true, id };
}

export function addPlayerToTeam(teamId, playerId) {
  const t = getTeam(teamId);
  if (!t.players.includes(playerId)) t.players.push(playerId);
  t.updatedAt = new Date().toISOString();
  teams.set(teamId, t);
  return t;
}

export function removePlayerFromTeam(teamId, playerId) {
  const t = getTeam(teamId);
  const before = t.players.length;
  t.players = t.players.filter((p) => p !== playerId);
  if (t.players.length === before) throw new NotFoundError("Player", playerId);
  t.updatedAt = new Date().toISOString();
  teams.set(teamId, t);
  return t;
}

export function resetTeamStore() {
  teams.clear();
}
