// src/lib/player-market.js
import { ValidationError } from "./errors.js";

const POSITION_WEIGHTS = {
  batsman: { runs: 1.2, wickets: 0.2, matches: 0.5 },
  bowler: { runs: 0.3, wickets: 1.5, matches: 0.5 },
  allrounder: { runs: 0.9, wickets: 1.0, matches: 0.6 },
  goalkeeper: { goals: 0.2, saves: 1.5, matches: 0.6 },
  forward: { goals: 1.4, assists: 1.0, matches: 0.5 },
  midfielder: { goals: 0.8, assists: 1.2, matches: 0.6 },
  defender: { goals: 0.4, tackles: 1.2, matches: 0.6 },
};

function normalize(value, scale = 1) {
  return Number.isFinite(value) ? value * scale : 0;
}

export function estimateMarketValue(player, { basePrice = 0, performance = {} } = {}) {
  if (!player) throw new ValidationError("Player is required");
  const position = (player.position || "allrounder").toLowerCase();
  const weights = POSITION_WEIGHTS[position] || POSITION_WEIGHTS.allrounder;
  let score = Number(basePrice || player.basePrice || 0);
  for (const [metric, weight] of Object.entries(weights)) {
    const value = Number(performance[metric] ?? player[metric] ?? 0);
    score += value * weight;
  }
  const age = Number(player.age);
  if (Number.isFinite(age)) {
    if (age < 21) score *= 1.1;
    else if (age > 32) score *= 0.85;
  }
  const form = Number(player.formRating || 0);
  if (Number.isFinite(form)) score *= 1 + (form - 5) * 0.02;
  return Math.round(Math.max(0, score));
}

export function rankPlayersByValue(players, { limit = 50 } = {}) {
  return [...(players || [])]
    .map((p) => ({ ...p, marketValue: estimateMarketValue(p) }))
    .sort((a, b) => b.marketValue - a.marketValue)
    .slice(0, limit);
}

export function comparePlayers(a, b) {
  const va = estimateMarketValue(a);
  const vb = estimateMarketValue(b);
  return { a: va, b: vb, difference: va - vb, higher: va >= vb ? a?.id || a?.name : b?.id || b?.name };
}

export function depreciationSchedule(initialValue, { years = 5, rate = 0.1 } = {}) {
  const schedule = [];
  let value = initialValue;
  for (let i = 1; i <= years; i++) {
    value = Math.round(value * (1 - rate));
    schedule.push({ year: i, value });
  }
  return schedule;
}
