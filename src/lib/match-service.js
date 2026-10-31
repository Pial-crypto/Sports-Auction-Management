// src/lib/match-service.js
import { ValidationError, NotFoundError, ConflictError } from "./errors.js";

const matches = new Map();
const tournaments = new Map();

export function registerTournament(tournamentId) {
  if (!tournamentId) throw new ValidationError("tournamentId required");
  if (!tournaments.has(tournamentId)) tournaments.set(tournamentId, { id: tournamentId, matches: [] });
  return tournaments.get(tournamentId);
}

export function createMatch(tournamentId, input) {
  if (!input?.homeTeam || !input?.awayTeam) throw new ValidationError("homeTeam and awayTeam required");
  if (input.homeTeam === input.awayTeam) throw new ValidationError("Teams must differ");
  registerTournament(tournamentId);
  const id = input.id || `m_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const match = {
    id,
    tournamentId,
    homeTeam: input.homeTeam,
    awayTeam: input.awayTeam,
    scheduledAt: input.scheduledAt || null,
    venue: input.venue || null,
    status: "scheduled",
    homeScore: null,
    awayScore: null,
    result: null,
    createdAt: new Date().toISOString(),
  };
  matches.set(id, match);
  tournaments.get(tournamentId).matches.push(id);
  return match;
}

export function getMatch(id) {
  const m = matches.get(id);
  if (!m) throw new NotFoundError("Match", id);
  return m;
}

export function listMatches(tournamentId) {
  if (tournamentId) {
    const t = tournaments.get(tournamentId);
    if (!t) return [];
    return t.matches.map((id) => matches.get(id)).filter(Boolean);
  }
  return [...matches.values()];
}

export function recordResult(id, homeScore, awayScore) {
  const m = getMatch(id);
  if (m.status === "completed") throw new ConflictError("Match already completed");
  if (!Number.isFinite(homeScore) || !Number.isFinite(awayScore)) throw new ValidationError("Scores must be numbers");
  if (homeScore < 0 || awayScore < 0) throw new ValidationError("Scores cannot be negative");
  m.homeScore = homeScore;
  m.awayScore = awayScore;
  m.status = "completed";
  m.result = homeScore > awayScore ? "home" : homeScore < awayScore ? "away" : "draw";
  m.completedAt = new Date().toISOString();
  matches.set(id, m);
  return m;
}

export function reschedule(id, newDate) {
  const m = getMatch(id);
  if (m.status === "completed") throw new ConflictError("Cannot reschedule completed match");
  if (!newDate) throw new ValidationError("newDate required");
  m.scheduledAt = newDate;
  m.status = "rescheduled";
  matches.set(id, m);
  return m;
}

export function cancelMatch(id, reason) {
  const m = getMatch(id);
  if (m.status === "completed") throw new ConflictError("Cannot cancel completed match");
  m.status = "cancelled";
  m.cancelReason = reason || null;
  matches.set(id, m);
  return m;
}

export function computeStandings(tournamentId, teamIds) {
  const list = listMatches(tournamentId).filter((m) => m.status === "completed");
  const table = new Map();
  for (const id of teamIds || []) table.set(id, { team: id, played: 0, won: 0, drawn: 0, lost: 0, points: 0, gf: 0, ga: 0 });
  for (const m of list) {
    const home = table.get(m.homeTeam);
    const away = table.get(m.awayTeam);
    if (!home || !away) continue;
    home.played += 1; away.played += 1;
    home.gf += m.homeScore; home.ga += m.awayScore;
    away.gf += m.awayScore; away.ga += m.homeScore;
    if (m.homeScore > m.awayScore) { home.won += 1; home.points += 3; away.lost += 1; }
    else if (m.homeScore < m.awayScore) { away.won += 1; away.points += 3; home.lost += 1; }
    else { home.drawn += 1; away.drawn += 1; home.points += 1; away.points += 1; }
  }
  return [...table.values()].sort((a, b) => b.points - a.points || (b.gf - b.ga) - (a.gf - a.ga));
}

export function resetMatchStore() {
  matches.clear();
  tournaments.clear();
}
