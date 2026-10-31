import { test } from "node:test";
import assert from "node:assert/strict";
import { generateId, generateUUID, generateShortCode } from "../src/lib/id-generator.js";
import { InMemoryQueue } from "../src/lib/queue.js";
import { hasPermission, getPermissions } from "../src/lib/permission.js";
import { searchItems, groupBy } from "../src/lib/search.js";

test("id generator", () => {
  const id = generateId("usr", 6);
  assert.ok(id.startsWith("usr_"));
  assert.equal(generateUUID().split("-").length, 5);
  assert.equal(generateShortCode(4).length, 4);
});

test("queue processes", async () => {
  const q = new InMemoryQueue({ concurrency: 1 });
  const results = [];
  q.register(async (item) => { results.push(item); });
  q.enqueue(1);
  q.enqueue(2);
  await new Promise((r) => setTimeout(r, 50));
  assert.deepEqual(results, [1, 2]);
});

test("permissions", () => {
  assert.equal(hasPermission("admin", "anything"), true);
  assert.equal(hasPermission("player", "budget:write"), false);
  assert.ok(getPermissions("organizer").includes("tournament:write"));
});

test("search and group", () => {
  const items = [{ name: "Virat", team: "RCB" }, { name: "Rohit", team: "MI" }];
  assert.equal(searchItems(items, "vir", { fields: ["name"] }).length, 1);
  const g = groupBy(items, "team");
  assert.equal(Object.keys(g).length, 2);
});
