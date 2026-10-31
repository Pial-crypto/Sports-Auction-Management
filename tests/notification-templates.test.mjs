import { test } from "node:test";
import assert from "node:assert/strict";
import { renderTemplate, listTemplates } from "../src/lib/notification-templates.js";

test("render welcome", () => {
  const t = renderTemplate("welcome", { name: "Pial" });
  assert.ok(t.subject.includes("Welcome"));
  assert.ok(t.body.includes("Pial"));
});

test("list templates", () => {
  assert.ok(listTemplates().includes("auctionStarted"));
});

test("unknown template throws", () => {
  assert.throws(() => renderTemplate("nope", {}));
});
