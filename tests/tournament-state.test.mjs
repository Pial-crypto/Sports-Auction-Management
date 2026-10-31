import { test } from "node:test";
import assert from "node:assert/strict";
import { canTransition, transitionTournament, TOURNAMENT_STATES } from "../src/lib/tournament-state.js";

test("valid transition draft->pending", () => {
  assert.equal(canTransition(TOURNAMENT_STATES.DRAFT, TOURNAMENT_STATES.PENDING_APPROVAL), true);
});

test("invalid transition completed->draft", () => {
  assert.equal(canTransition(TOURNAMENT_STATES.COMPLETED, TOURNAMENT_STATES.DRAFT), false);
});

test("transitionTournament updates status and history", () => {
  const t = { id: "t1", status: TOURNAMENT_STATES.DRAFT };
  const next = transitionTournament(t, TOURNAMENT_STATES.PENDING_APPROVAL, { actor: "u1" });
  assert.equal(next.status, TOURNAMENT_STATES.PENDING_APPROVAL);
  assert.equal(next.statusHistory.length, 1);
  assert.equal(next.previousStatus, TOURNAMENT_STATES.DRAFT);
});

test("transitionTournament throws on invalid", () => {
  const t = { id: "t1", status: TOURNAMENT_STATES.COMPLETED };
  assert.throws(() => transitionTournament(t, TOURNAMENT_STATES.DRAFT));
});
