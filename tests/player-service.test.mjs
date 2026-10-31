import { test } from "node:test";
import assert from "node:assert/strict";
import { createPlayer, updatePlayer, assignTeam, topPlayersByValue, resetPlayerStore } from "../src/lib/player-service.js";

test("create player", () => {
  resetPlayerStore();
  const p = createPlayer({ name: "Virat", position: "batsman", basePrice: 1000 });
  assert.equal(p.name, "Virat");
});

test("assign team and update", () => {
  resetPlayerStore();
  const p = createPlayer({ name: "Rohit", position: "batsman" });
  assignTeam(p.id, "team1");
  const u = updatePlayer(p.id, { basePrice: 500 });
  assert.equal(u.teamId, "team1");
  assert.equal(u.basePrice, 500);
});

test("topPlayersByValue", () => {
  resetPlayerStore();
  createPlayer({ name: "A", position: "batsman", runs: 100, basePrice: 10 });
  createPlayer({ name: "B", position: "batsman", runs: 10, basePrice: 10 });
  const top = topPlayersByValue(1);
  assert.equal(top[0].name, "A");
});
