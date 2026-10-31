import { test } from "node:test";
import assert from "node:assert/strict";
import { computePlayerStats, teamStandings, computeAuctionSummary } from "../src/lib/analytics.js";

test("computePlayerStats aggregates", () => {
  const stats = computePlayerStats([{ playerId: "p1", runs: 10 }, { playerId: "p1", runs: 20 }]);
  assert.equal(stats[0].runs, 30);
  assert.equal(stats[0].matches, 2);
});

test("teamStandings sorts by points", () => {
  const table = teamStandings([{ id: "a", name: "A" }, { id: "b", name: "B" }], [{ homeTeamId: "a", awayTeamId: "b", homeScore: 2, awayScore: 1 }]);
  assert.equal(table[0].team, "A");
  assert.equal(table[0].points, 3);
});

test("computeAuctionSummary", () => {
  const r = computeAuctionSummary([{ playerId: "p1", amount: 5 }, { playerId: "p1", amount: 10 }], [{ sold: true, soldPrice: 10 }, { sold: false }]);
  assert.equal(r.playerBidStats[0].highest, 10);
  assert.equal(r.playersSold, 1);
  assert.equal(r.playersUnsold, 1);
});
