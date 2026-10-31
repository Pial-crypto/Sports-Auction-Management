// src/lib/permission.js
const ROLE_PERMISSIONS = {
  admin: ["*"],
  organizer: ["tournament:read", "tournament:write", "player:read", "player:write", "team:read", "team:write", "match:read", "match:write", "budget:read", "budget:write", "announcement:read", "announcement:write"],
  manager: ["tournament:read", "player:read", "team:read", "team:write", "match:read", "budget:read", "announcement:read"],
  player: ["tournament:read", "player:read", "match:read", "announcement:read"],
  viewer: ["tournament:read", "match:read", "announcement:read"],
};

export function getPermissions(role) {
  return ROLE_PERMISSIONS[role] || [];
}

export function hasPermission(role, permission) {
  const perms = getPermissions(role);
  if (perms.includes("*")) return true;
  return perms.includes(permission);
}

export function requirePermission(role, permission) {
  if (!hasPermission(role, permission)) {
    const err = new Error("Forbidden");
    err.status = 403;
    throw err;
  }
  return true;
}

export function canAccessResource(role, ownerId, userId) {
  if (role === "admin") return true;
  return ownerId === userId;
}
