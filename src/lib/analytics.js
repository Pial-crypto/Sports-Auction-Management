// src/lib/analytics.js
export function computePlayerStats(performances) {
  const byPlayer = new Map();
  for (const p of performances || []) {
    const id = p.playerId || p.player_id;
    if (!id) continue;
    const entry = byPlayer.get(id) || { playerId: id, name: p.playerName || p.name || id, matches: 0, runs: 0, wickets: 0, goals: 0, assists: 0 };
    entry.matches += 1;
    entry.runs += Number(p.runs || 0);
    entry.wickets += Number(p.wickets || 0);
    entry.goals += Number(p.goals || 0);
    entry.assists += Number(p.assists || 0);
    byPlayer.set(id, entry);
  }
  return [...byPlayer.values()].map((e) => ({
    ...e,
    battingAverage: e.matches ? (e.runs / e.matches).toFixed(2) : "0.00",
    goalContributions: e.goals + e.assists,
  }));
}

export function topPerformers(stats, { metric = "runs", limit = 10 } = {}) {
  return [...stats].sort((a, b) => (b[metric] || 0) - (a[metric] || 0)).slice(0, limit);
}

export function teamStandings(teams, matches) {
  const table = new Map();
  for (const t of teams || []) {
    table.set(t.id || t.name, { team: t.name || t.id, played: 0, won: 0, drawn: 0, lost: 0, points: 0, goalsFor: 0, goalsAgainst: 0 });
  }
  for (const m of matches || []) {
    const home = table.get(m.homeTeamId || m.home);
    const away = table.get(m.awayTeamId || m.away);
    if (!home || !away) continue;
    home.played += 1; away.played += 1;
    const hs = Number(m.homeScore || 0); const as = Number(m.awayScore || 0);
    home.goalsFor += hs; home.goalsAgainst += as;
    away.goalsFor += as; away.goalsAgainst += hs;
    if (hs > as) { home.won += 1; home.points += 3; away.lost += 1; }
    else if (hs < as) { away.won += 1; away.points += 3; home.lost += 1; }
    else { home.drawn += 1; away.drawn += 1; home.points += 1; away.points += 1; }
  }
  return [...table.values()].sort((a, b) => b.points - a.points || (b.goalsFor - b.goalsAgainst) - (a.goalsFor - a.goalsAgainst));
}

export function computeAuctionSummary(bids, players) {
  const byPlayer = new Map();
  for (const b of bids || []) {
    const cur = byPlayer.get(b.playerId) || { playerId: b.playerId, bids: 0, highest: 0 };
    cur.bids += 1;
    cur.highest = Math.max(cur.highest, Number(b.amount || 0));
    byPlayer.set(b.playerId, cur);
  }
  const totalSpent = (players || []).reduce((s, p) => s + Number(p.soldPrice || 0), 0);
  return {
    playerBidStats: [...byPlayer.values()],
    totalSpent,
    playersSold: (players || []).filter((p) => p.sold).length,
    playersUnsold: (players || []).filter((p) => !p.sold).length,
  };
}

