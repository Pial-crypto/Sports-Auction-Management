// src/instrumentation.js
export async function register() {
  if (process.env.NEXT_RUNTIME === "nodejs") {
    const { assertConfig } = await import("./lib/config.js");
    try {
      assertConfig();
      console.log("[instrumentation] Configuration validated");
    } catch (err) {
      console.error("[instrumentation] Configuration invalid:", err?.message);
    }
  }
}
