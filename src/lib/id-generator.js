// src/lib/id-generator.js
import { randomBytes } from "crypto";

export function generateId(prefix = "id", length = 8) {
  const bytes = randomBytes(Math.ceil(length / 2));
  return `${prefix}_${bytes.toString("hex").slice(0, length)}`;
}

export function generateUUID() {
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export function generateShortCode(length = 6) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let out = "";
  for (let i = 0; i < length; i++) out += chars[Math.floor(Math.random() * chars.length)];
  return out;
}
