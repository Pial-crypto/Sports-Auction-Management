// src/lib/tournament-state.js
import { ValidationError, ConflictError } from "./errors.js";

export const TOURNAMENT_STATES = {
  DRAFT: "draft",
  PENDING_APPROVAL: "pending_approval",
  APPROVED: "approved",
  REGISTRATION_OPEN: "registration_open",
  REGISTRATION_CLOSED: "registration_closed",
  AUCTION_SCHEDULED: "auction_scheduled",
  AUCTION_LIVE: "auction_live",
  AUCTION_COMPLETED: "auction_completed",
  IN_PROGRESS: "in_progress",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
  REJECTED: "rejected",
};

const TRANSITIONS = {
  [TOURNAMENT_STATES.DRAFT]: [TOURNAMENT_STATES.PENDING_APPROVAL, TOURNAMENT_STATES.CANCELLED],
  [TOURNAMENT_STATES.PENDING_APPROVAL]: [TOURNAMENT_STATES.APPROVED, TOURNAMENT_STATES.REJECTED, TOURNAMENT_STATES.CANCELLED],
  [TOURNAMENT_STATES.APPROVED]: [TOURNAMENT_STATES.REGISTRATION_OPEN, TOURNAMENT_STATES.CANCELLED],
  [TOURNAMENT_STATES.REGISTRATION_OPEN]: [TOURNAMENT_STATES.REGISTRATION_CLOSED, TOURNAMENT_STATES.CANCELLED],
  [TOURNAMENT_STATES.REGISTRATION_CLOSED]: [TOURNAMENT_STATES.AUCTION_SCHEDULED, TOURNAMENT_STATES.CANCELLED],
  [TOURNAMENT_STATES.AUCTION_SCHEDULED]: [TOURNAMENT_STATES.AUCTION_LIVE, TOURNAMENT_STATES.CANCELLED],
  [TOURNAMENT_STATES.AUCTION_LIVE]: [TOURNAMENT_STATES.AUCTION_COMPLETED, TOURNAMENT_STATES.CANCELLED],
  [TOURNAMENT_STATES.AUCTION_COMPLETED]: [TOURNAMENT_STATES.IN_PROGRESS],
  [TOURNAMENT_STATES.IN_PROGRESS]: [TOURNAMENT_STATES.COMPLETED, TOURNAMENT_STATES.CANCELLED],
  [TOURNAMENT_STATES.COMPLETED]: [],
  [TOURNAMENT_STATES.CANCELLED]: [],
  [TOURNAMENT_STATES.REJECTED]: [TOURNAMENT_STATES.DRAFT],
};

export function canTransition(from, to) {
  if (!from || !to) return false;
  if (from === to) return false;
  const allowed = TRANSITIONS[from];
  if (!allowed) return false;
  return allowed.includes(to);
}

export function transitionTournament(tournament, to, { actor, reason } = {}) {
  if (!tournament) throw new ValidationError("Tournament is required");
  const from = tournament.status;
  if (!canTransition(from, to)) {
    throw new ConflictError(`Invalid transition from ${from} to ${to}`);
  }
  const now = new Date().toISOString();
  return {
    ...tournament,
    status: to,
    previousStatus: from,
    statusHistory: [...(tournament.statusHistory || []), { from, to, at: now, actor: actor || null, reason: reason || null }],
    updatedAt: now,
  };
}

export function isTerminal(state) {
  return state === TOURNAMENT_STATES.COMPLETED || state === TOURNAMENT_STATES.CANCELLED;
}

export function isActive(state) {
  return [TOURNAMENT_STATES.AUCTION_LIVE, TOURNAMENT_STATES.IN_PROGRESS, TOURNAMENT_STATES.REGISTRATION_OPEN].includes(state);
}

export function getAllowedTransitions(state) {
  return [...(TRANSITIONS[state] || [])];
}

