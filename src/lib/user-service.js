// src/lib/user-service.js
import { ValidationError, NotFoundError, ConflictError } from "./errors.js";

const users = new Map();

export function createUser(input) {
  if (!input?.email) throw new ValidationError("Email is required");
  if (!input?.name) throw new ValidationError("Name is required");
  const id = input.id || `usr_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  for (const u of users.values()) {
    if (u.email === input.email) throw new ConflictError("Email already registered");
  }
  const record = {
    id,
    name: input.name,
    email: input.email,
    role: input.role || "player",
    teamId: input.teamId || null,
    tournamentId: input.tournamentId || null,
    active: true,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  users.set(id, record);
  return record;
}

export function getUser(id) {
  const u = users.get(id);
  if (!u) throw new NotFoundError("User", id);
  return u;
}

export function getUserByEmail(email) {
  for (const u of users.values()) {
    if (u.email === email) return u;
  }
  throw new NotFoundError("User", email);
}

export function listUsers({ role, tournamentId, active } = {}) {
  return [...users.values()].filter((u) => {
    if (role && u.role !== role) return false;
    if (tournamentId && u.tournamentId !== tournamentId) return false;
    if (active !== undefined && u.active !== active) return false;
    return true;
  });
}

export function updateUser(id, patch) {
  const u = getUser(id);
  const updated = { ...u, ...patch, id: u.id, updatedAt: new Date().toISOString() };
  users.set(id, updated);
  return updated;
}

export function deactivateUser(id) {
  const u = getUser(id);
  u.active = false;
  u.updatedAt = new Date().toISOString();
  users.set(id, u);
  return u;
}

export function resetUserStore() {
  users.clear();
}
