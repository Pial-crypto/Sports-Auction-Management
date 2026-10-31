// src/lib/practice-service.js
import { ValidationError, NotFoundError } from "./errors.js";

const sessions = new Map();

export function scheduleSession(input) {
  if (!input?.tournamentId) throw new ValidationError("tournamentId required");
  if (!input?.teamId) throw new ValidationError("teamId required");
  if (!input?.scheduledAt) throw new ValidationError("scheduledAt required");
  const id = input.id || `ps_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const record = {
    id,
    tournamentId: input.tournamentId,
    teamId: input.teamId,
    scheduledAt: input.scheduledAt,
    durationMinutes: Number(input.durationMinutes || 60),
    focus: input.focus || null,
    status: "scheduled",
    notes: input.notes || null,
    createdAt: new Date().toISOString(),
  };
  sessions.set(id, record);
  return record;
}

export function getSession(id) {
  const s = sessions.get(id);
  if (!s) throw new NotFoundError("PracticeSession", id);
  return s;
}

export function listSessions({ tournamentId, teamId, status } = {}) {
  return [...sessions.values()].filter((s) => {
    if (tournamentId && s.tournamentId !== tournamentId) return false;
    if (teamId && s.teamId !== teamId) return false;
    if (status && s.status !== status) return false;
    return true;
  });
}

export function updateSession(id, patch) {
  const s = getSession(id);
  const updated = { ...s, ...patch, id: s.id, updatedAt: new Date().toISOString() };
  sessions.set(id, updated);
  return updated;
}

export function cancelSession(id, reason) {
  const s = getSession(id);
  s.status = "cancelled";
  s.cancelReason = reason || null;
  sessions.set(id, s);
  return s;
}

export function completeSession(id, notes) {
  const s = getSession(id);
  s.status = "completed";
  if (notes) s.notes = notes;
  s.completedAt = new Date().toISOString();
  sessions.set(id, s);
  return s;
}

export function resetPracticeStore() {
  sessions.clear();
}
