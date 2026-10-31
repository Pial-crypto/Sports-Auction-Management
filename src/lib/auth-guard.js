// src/lib/auth-guard.js
import jwt from "jsonwebtoken";
import { UnauthorizedError, ForbiddenError } from "./errors.js";

export function extractBearerToken(req) {
  const header = req?.headers?.get?.("authorization") || req?.headers?.get?.("Authorization");
  if (!header) return null;
  const parts = header.trim().split(/\s+/);
  if (parts.length !== 2 || parts[0].toLowerCase() !== "bearer") return null;
  return parts[1];
}

export function verifyAccessToken(token, secret = process.env.JWT_SECRET) {
  if (!token) throw new UnauthorizedError("Missing access token");
  if (!secret) throw new Error("JWT_SECRET is not configured");
  try {
    return jwt.verify(token, secret);
  } catch (err) {
    throw new UnauthorizedError("Invalid or expired access token");
  }
}

export function requireAuth(req, { roles = [] } = {}) {
  const token = extractBearerToken(req);
  const payload = verifyAccessToken(token);
  if (roles.length && !roles.includes(payload.role) && !roles.includes(payload.userRole)) {
    throw new ForbiddenError("Insufficient permissions");
  }
  return payload;
}

export function optionalAuth(req) {
  const token = extractBearerToken(req);
  if (!token) return null;
  try {
    return verifyAccessToken(token);
  } catch {
    return null;
  }
}

export function signAccessToken(payload, { expiresIn = "1h", secret = process.env.JWT_SECRET } = {}) {
  if (!secret) throw new Error("JWT_SECRET is not configured");
  return jwt.sign(payload, secret, { expiresIn, algorithm: "HS256" });
}

