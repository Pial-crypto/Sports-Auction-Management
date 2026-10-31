// src/lib/api-handler.js
import { NextResponse } from "next/server";
import { getLogger, createCorrelationId } from "./logger.js";
import { toErrorResponse, wrapUnknown } from "./errors.js";

function getCorrelationId(req) {
  return req?.headers?.get?.("x-correlation-id") || createCorrelationId();
}

export function withHandler(handler, { loggerContext = {} } = {}) {
  return async function wrapped(req, ...rest) {
    const correlationId = getCorrelationId(req);
    const logger = getLogger({ ...loggerContext, correlationId });
    const started = Date.now();
    try {
      logger.info("request.start", { method: req?.method, url: req?.url });
      const result = await handler(req, { logger, correlationId }, ...rest);
      if (result instanceof Response) {
        logger.info("request.end", { status: result.status, durationMs: Date.now() - started });
        result.headers.set("x-correlation-id", correlationId);
        return result;
      }
      const response = NextResponse.json(result?.body ?? result, { status: result?.status ?? 200 });
      response.headers.set("x-correlation-id", correlationId);
      logger.info("request.end", { status: response.status, durationMs: Date.now() - started });
      return response;
    } catch (err) {
      const error = wrapUnknown(err);
      const { status, payload } = toErrorResponse(error, correlationId);
      logger.error("request.error", { status, code: payload.error.code, message: payload.error.message, durationMs: Date.now() - started, stack: error.stack });
      const response = NextResponse.json(payload, { status });
      response.headers.set("x-correlation-id", correlationId);
      return response;
    }
  };
}

export function jsonBody(req) {
  return req.json().catch(() => ({}));
}

export function ok(body, status = 200) {
  return { body, status };
}

export function fail(error) {
  throw error;
}

