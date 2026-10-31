// src/lib/tournament-service.js
import { ValidationError, NotFoundError, ConflictError } from "./errors.js";
import { transitionTournament, TOURNAMENT_STATES, canTransition } from "./tournament-state.js";

const store = new Map();

export function createTournament(input) {
  if (!input?.name) throw new ValidationError("Tournament name is required");
  const id = input.id || `t_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
  if (store.has(id)) throw new ConflictError("Tournament already exists", { id });
  const now = new Date().toISOString();
  const tournament = {
    id,
    name: input.name,
    sport: input.sport || "cricket",
    status: TOURNAMENT_STATES.DRAFT,
    statusHistory: [],
    budget: Number(input.budget || 0),
    teams: [],
    players: [],
    matches: [],
    createdAt: now,
    updatedAt: now,
    ...input,
  };
  tournament.id = id;
  tournament.status = TOURNAMENT_STATES.DRAFT;
  store.set(id, tournament);
  return tournament;
}

export function getTournament(id) {
  const t = store.get(id);
  if (!t) throw new NotFoundError("Tournament", id);
  return t;
}

export function listTournaments({ status, sport } = {}) {
  return [...store.values()].filter((t) => {
    if (status && t.status !== status) return false;
    if (sport && t.sport !== sport) return false;
    return true;
  });
}

export function updateTournament(id, patch) {
  const t = getTournament(id);
  if (t.status === TOURNAMENT_STATES.COMPLETED || t.status === TOURNAMENT_STATES.CANCELLED) {
    throw new ConflictError("Cannot update a terminal tournament");
  }
  const updated = { ...t, ...patch, id: t.id, updatedAt: new Date().toISOString() };
  store.set(id, updated);
  return updated;
}

export function changeStatus(id, to, meta) {
  const t = getTournament(id);
  if (!canTransition(t.status, to)) throw new ConflictError(`Invalid transition ${t.status} -> ${to}`);
  const updated = transitionTournament(t, to, meta);
  store.set(id, updated);
  return updated;
}

export function deleteTournament(id) {
  const t = getTournament(id);
  if (t.status !== TOURNAMENT_STATES.DRAFT) throw new ConflictError("Only draft tournaments can be deleted");
  store.delete(id);
  return { deleted: true, id };
}

export function addTeam(id, team) {
  const t = getTournament(id);
  if (!team?.name) throw new ValidationError("Team name is required");
  const teamRecord = { id: team.id || `team_${Date.now()}`, ...team, joinedAt: new Date().toISOString() };
  t.teams.push(teamRecord);
  store.set(id, t);
  return teamRecord;
}

export function removeTeam(id, teamId) {
  const t = getTournament(id);
  const before = t.teams.length;
  t.teams = t.teams.filter((x) => x.id !== teamId);
  if (t.teams.length === before) throw new NotFoundError("Team", teamId);
  store.set(id, t);
  return { removed: true, teamId };
}

export function resetTournamentStore() {
  store.clear();
}
