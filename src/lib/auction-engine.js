// src/lib/auction-engine.js
import { ValidationError, ConflictError } from "./errors.js";

export function validateBid({ bidAmount, currentPrice, minIncrement, budgetRemaining, reservePrice }) {
  const errors = [];
  if (!Number.isFinite(bidAmount) || bidAmount <= 0) errors.push("Bid must be a positive number");
  if (Number.isFinite(currentPrice) && bidAmount <= currentPrice) errors.push("Bid must exceed current price");
  if (Number.isFinite(minIncrement) && bidAmount - (currentPrice || 0) < minIncrement) errors.push(`Bid increment must be at least ${minIncrement}`);
  if (Number.isFinite(budgetRemaining) && bidAmount > budgetRemaining) errors.push("Bid exceeds remaining budget");
  if (Number.isFinite(reservePrice) && bidAmount < reservePrice) errors.push("Bid below reserve price");
  return { valid: errors.length === 0, errors };
}

export function computeNextMinimumBid(currentPrice, minIncrement) {
  const base = Number.isFinite(currentPrice) ? currentPrice : 0;
  const inc = Number.isFinite(minIncrement) && minIncrement > 0 ? minIncrement : 1;
  return base + inc;
}

export function isAuctionExpired(endTime, now = Date.now()) {
  if (!endTime) return false;
  const end = typeof endTime === "number" ? endTime : new Date(endTime).getTime();
  return Number.isFinite(end) && now >= end;
}

export function applyAntiSniping({ endTime, now = Date.now(), extensionMs = 30_000, thresholdMs = 30_000 }) {
  const end = typeof endTime === "number" ? endTime : new Date(endTime).getTime();
  if (!Number.isFinite(end)) return endTime;
  const remaining = end - now;
  if (remaining >= 0 && remaining <= thresholdMs) {
    return new Date(end + extensionMs).toISOString();
  }
  return typeof endTime === "number" ? end : new Date(end).toISOString();
}

export function settleAuction({ bids, reservePrice }) {
  if (!Array.isArray(bids) || bids.length === 0) {
    return { sold: false, winner: null, price: null, reason: "no_bids" };
  }
  const sorted = [...bids].sort((a, b) => b.amount - a.amount);
  const top = sorted[0];
  if (Number.isFinite(reservePrice) && top.amount < reservePrice) {
    return { sold: false, winner: top.bidder, price: top.amount, reason: "reserve_not_met" };
  }
  return { sold: true, winner: top.bidder, price: top.amount, reason: "sold" };
}

export function buildBidRecord({ tournamentId, playerId, bidder, amount, teamId }) {
  if (!tournamentId || !playerId || !bidder || !Number.isFinite(amount)) {
    throw new ValidationError("Invalid bid record payload");
  }
  return {
    id: `bid_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`,
    tournamentId,
    playerId,
    bidder,
    teamId: teamId || null,
    amount,
    createdAt: new Date().toISOString(),
  };
}

