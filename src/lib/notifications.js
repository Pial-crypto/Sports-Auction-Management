// src/lib/notifications.js
import { getLogger } from "./logger.js";

const logger = getLogger({ component: "notifications" });

export class NotificationChannel {
  async send(notification) {
    throw new Error("Not implemented");
  }
}

export class InAppChannel extends NotificationChannel {
  constructor(store = []) {
    super();
    this.store = store;
  }
  async send(notification) {
    const record = { id: `notif_${Date.now()}`, read: false, createdAt: new Date().toISOString(), ...notification };
    this.store.push(record);
    logger.debug("notification.inapp.sent", { id: record.id, userId: notification.userId });
    return record;
  }
  listForUser(userId) {
    return this.store.filter((n) => n.userId === userId).sort((a, b) => b.createdAt.localeCompare(a.createdAt));
  }
  markRead(id) {
    const n = this.store.find((x) => x.id === id);
    if (n) n.read = true;
    return n || null;
  }
}

export class EmailChannel extends NotificationChannel {
  constructor(transport = null) {
    super();
    this.transport = transport;
  }
  async send(notification) {
    if (!this.transport) {
      logger.warn("notification.email.no_transport", { to: notification.to });
      return { queued: false, reason: "no_transport" };
    }
    try {
      await this.transport.sendMail({
        to: notification.to,
        subject: notification.subject,
        text: notification.text || notification.body,
        html: notification.html,
      });
      logger.info("notification.email.sent", { to: notification.to });
      return { queued: true };
    } catch (err) {
      logger.error("notification.email.failed", { to: notification.to, error: err?.message });
      return { queued: false, reason: err?.message };
    }
  }
}

export class NotificationService {
  constructor(channels = []) {
    this.channels = channels;
  }
  async notify(notification, { channels = null } = {}) {
    const targets = channels ? this.channels.filter((c) => channels.includes(c.name)) : this.channels;
    const results = [];
    for (const channel of targets) {
      try {
        results.push({ channel: channel.constructor.name, result: await channel.send(notification) });
      } catch (err) {
        logger.error("notification.channel.failed", { channel: channel.constructor.name, error: err?.message });
        results.push({ channel: channel.constructor.name, error: err?.message });
      }
    }
    return results;
  }
}

