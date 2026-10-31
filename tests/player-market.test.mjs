import { test } from "node:test";
import assert from "node:assert/strict";
import { estimateMarketValue, rankPlayersByValue, depreciationSchedule } from "../src/lib/player-market.js";

test("estimateMarketValue positive", () => {
  const v = estimateMarketValue({ position: "batsman", runs: 500, matches: 10, age: 24, basePrice: 1000 });
  assert.ok(v > 1000);
});

test("rankPlayersByValue sorts", () => {
  const ranked = rankPlayersByValue([{ name: "a", runs: 10 }, { name: "b", runs: 100 }], { limit: 2 });
  assert.equal(ranked[0].name, "b");
});

test("depreciationSchedule length", () => {
  const s = depreciationSchedule(1000, { years: 3 });
  assert.equal(s.length, 3);
  assert.ok(s[2].value < s[0].value);
});
