import { test } from "node:test";
import assert from "node:assert/strict";
import { createTeam, addPlayerToTeam, listTeams, getTeam, resetTeamStore } from "../src/lib/team-service.js";

test("create team and add player", () => {
  resetTeamStore();
  const t = createTeam({ name: "Tigers", tournamentId: "t1" });
  addPlayerToTeam(t.id, "p1");
  assert.equal(getTeam(t.id).players.length, 1);
});

test("list by tournament", () => {
  resetTeamStore();
  createTeam({ name: "A", tournamentId: "t1" });
  createTeam({ name: "B", tournamentId: "t2" });
  assert.equal(listTeams({ tournamentId: "t1" }).length, 1);
});
