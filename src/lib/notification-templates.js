// src/lib/notification-templates.js
export const TEMPLATES = {
  welcome: (data) => ({
    subject: "Welcome to Sports Auction Management",
    body: `Hello ${data.name || "there"}, your account has been created.`,
  }),
  auctionStarted: (data) => ({
    subject: `Auction started: ${data.tournamentName || ""}`,
    body: `The auction for ${data.tournamentName || "tournament"} has started. Join now.`,
  }),
  bidPlaced: (data) => ({
    subject: "New bid placed",
    body: `${data.bidder || "A bidder"} placed a bid of ${data.amount} on ${data.playerName || "player"}.`,
  }),
  playerSold: (data) => ({
    subject: "Player sold",
    body: `${data.playerName || "Player"} sold to ${data.teamName || "team"} for ${data.price}.`,
  }),
  budgetAlert: (data) => ({
    subject: "Budget alert",
    body: `Budget for ${data.owner || "team"} is ${data.remaining} remaining (${data.percent}%).`,
  }),
  matchScheduled: (data) => ({
    subject: "Match scheduled",
    body: `${data.home} vs ${data.away} on ${data.date} at ${data.venue || "TBD"}.`,
  }),
  announcement: (data) => ({
    subject: data.title || "New announcement",
    body: data.content || "",
  }),
};

export function renderTemplate(name, data = {}) {
  const fn = TEMPLATES[name];
  if (!fn) throw new Error(`Unknown template: ${name}`);
  return fn(data);
}

export function listTemplates() {
  return Object.keys(TEMPLATES);
}
