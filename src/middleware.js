// src/middleware.js
import { NextResponse } from "next/server";

export function middleware(request) {
  const correlationId = request.headers.get("x-correlation-id") || `${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  const response = NextResponse.next();
  response.headers.set("x-correlation-id", correlationId);
  response.headers.set("x-frame-options", "DENY");
  response.headers.set("x-content-type-options", "nosniff");
  response.headers.set("referrer-policy", "strict-origin-when-cross-origin");
  return response;
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico|public).*)"],
};
