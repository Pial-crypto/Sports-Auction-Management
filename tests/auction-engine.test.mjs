import { test } from "node:test";
import assert from "node:assert/strict";
import { validateBid, computeNextMinimumBid, settleAuction, applyAntiSniping } from "../src/lib/auction-engine.js";

test("validateBid accepts valid", () => {
  const r = validateBid({ bidAmount: 100, currentPrice: 80, minIncrement: 5, budgetRemaining: 200 });
  assert.equal(r.valid, true);
});

test("validateBid rejects low increment", () => {
  const r = validateBid({ bidAmount: 82, currentPrice: 80, minIncrement: 5 });
  assert.equal(r.valid, false);
});

test("computeNextMinimumBid", () => {
  assert.equal(computeNextMinimumBid(80, 5), 85);
});

test("settleAuction picks highest", () => {
  const r = settleAuction({ bids: [{ bidder: "a", amount: 10 }, { bidder: "b", amount: 20 }], reservePrice: 5 });
  assert.equal(r.sold, true);
  assert.equal(r.winner, "b");
  assert.equal(r.price, 20);
});

test("settleAuction reserve not met", () => {
  const r = settleAuction({ bids: [{ bidder: "a", amount: 10 }], reservePrice: 20 });
  assert.equal(r.sold, false);
  assert.equal(r.reason, "reserve_not_met");
});

test("applyAntiSniping extends near end", () => {
  const now = Date.now();
  const end = new Date(now + 10000).toISOString();
  const newEnd = applyAntiSniping({ endTime: end, now, extensionMs: 30000, thresholdMs: 30000 });
  assert.notEqual(newEnd, end);
});
