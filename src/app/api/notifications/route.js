// src/app/api/notifications/route.js
import { withHandler, jsonBody } from "@/lib/api-handler.js";
import { requireAuth } from "@/lib/auth-guard.js";
import { InAppChannel, NotificationService } from "@/lib/notifications.js";

const channel = new InAppChannel();
const service = new NotificationService([channel]);

export const GET = withHandler(async (req) => {
  const user = requireAuth(req);
  const list = channel.listForUser(user.id || user.email);
  return { body: { notifications: list }, status: 200 };
});

export const POST = withHandler(async (req) => {
  const user = requireAuth(req);
  const body = await jsonBody(req);
  const result = await service.notify({ userId: user.id || user.email, ...body });
  return { body: { result }, status: 201 };
});
