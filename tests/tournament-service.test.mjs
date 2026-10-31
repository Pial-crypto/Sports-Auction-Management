import { test } from "node:test";
import assert from "node:assert/strict";
import { createTournament, getTournament, changeStatus, addTeam, deleteTournament, resetTournamentStore } from "../src/lib/tournament-service.js";
import { TOURNAMENT_STATES } from "../src/lib/tournament-state.js";

test("create and get tournament", () => {
  resetTournamentStore();
  const t = createTournament({ name: "T1", sport: "cricket" });
  assert.equal(getTournament(t.id).name, "T1");
});

test("changeStatus valid", () => {
  resetTournamentStore();
  const t = createTournament({ name: "T2" });
  const next = changeStatus(t.id, "pending_approval", { actor: "u" });
  assert.equal(next.status, "pending_approval");
});

test("addTeam", () => {
  resetTournamentStore();
  const t = createTournament({ name: "T3" });
  const team = addTeam(t.id, { name: "Team A" });
  assert.equal(getTournament(t.id).teams.length, 1);
  assert.equal(team.name, "Team A");
});

test("delete only draft", () => {
  resetTournamentStore();
  const t = createTournament({ name: "T4" });
  changeStatus(t.id, "pending_approval");
  assert.throws(() => deleteTournament(t.id));
});
