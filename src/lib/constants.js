// src/lib/constants.js
export const SPORTS = ["cricket", "football", "basketball", "hockey", "kabaddi", "volleyball"];

export const USER_ROLES = {
  ADMIN: "admin",
  ORGANIZER: "organizer",
  MANAGER: "manager",
  PLAYER: "player",
  VIEWER: "viewer",
};

export const TOURNAMENT_STATUSES = [
  "draft", "pending_approval", "approved", "registration_open", "registration_closed",
  "auction_scheduled", "auction_live", "auction_completed", "in_progress", "completed", "cancelled", "rejected",
];

export const MATCH_STATUSES = ["scheduled", "rescheduled", "completed", "cancelled"];

export const AUCTION_STATUSES = ["pending", "live", "paused", "completed", "cancelled"];

export const REQUEST_TYPES = ["join_tournament", "join_team", "player_approval", "budget_approval"];

export const BUDGET_CATEGORIES = ["player", "equipment", "travel", "venue", "marketing", "medical", "other"];

export const HTTP_STATUS = {
  OK: 200,
  CREATED: 201,
  NO_CONTENT: 204,
  BAD_REQUEST: 400,
  UNAUTHORIZED: 401,
  FORBIDDEN: 403,
  NOT_FOUND: 404,
  CONFLICT: 409,
  UNPROCESSABLE: 422,
  TOO_MANY_REQUESTS: 429,
  INTERNAL: 500,
  BAD_GATEWAY: 502,
};
