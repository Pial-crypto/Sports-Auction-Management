// src/lib/announcement-service.js
import { ValidationError, NotFoundError } from "./errors.js";

const store = new Map();

export function createAnnouncement(input) {
  if (!input?.title) throw new ValidationError("Title is required");
  if (!input?.content) throw new ValidationError("Content is required");
  const id = input.id || `ann_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
  const now = new Date().toISOString();
  const record = {
    id,
    title: input.title,
    content: input.content,
    audience: input.audience || "all",
    tournamentId: input.tournamentId || null,
    author: input.author || null,
    pinned: !!input.pinned,
    createdAt: now,
    updatedAt: now,
  };
  store.set(id, record);
  return record;
}

export function getAnnouncement(id) {
  const a = store.get(id);
  if (!a) throw new NotFoundError("Announcement", id);
  return a;
}

export function listAnnouncements({ tournamentId, audience, pinned } = {}) {
  return [...store.values()]
    .filter((a) => {
      if (tournamentId && a.tournamentId !== tournamentId) return false;
      if (audience && a.audience !== audience && a.audience !== "all") return false;
      if (pinned !== undefined && a.pinned !== pinned) return false;
      return true;
    })
    .sort((a, b) => {
      if (a.pinned !== b.pinned) return a.pinned ? -1 : 1;
      return b.createdAt.localeCompare(a.createdAt);
    });
}

export function updateAnnouncement(id, patch) {
  const a = getAnnouncement(id);
  const updated = { ...a, ...patch, id: a.id, updatedAt: new Date().toISOString() };
  store.set(id, updated);
  return updated;
}

export function deleteAnnouncement(id) {
  if (!store.has(id)) throw new NotFoundError("Announcement", id);
  store.delete(id);
  return { deleted: true, id };
}

export function resetAnnouncementStore() {
  store.clear();
}
