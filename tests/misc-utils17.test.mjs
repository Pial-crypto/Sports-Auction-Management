import { test } from "node:test";
import assert from "node:assert/strict";
import { createContainer } from "../src/lib/di-container.js";
import { registerService, getService, clearServices } from "../src/lib/service-locator.js";
import { createRegistry } from "../src/lib/registry.js";
import { createFactory } from "../src/lib/factory.js";

test("di container", () => {
  const c = createContainer();
  c.register("foo", () => ({ value: 42 }), { singleton: true });
  assert.equal(c.resolve("foo").value, 42);
  assert.equal(c.resolve("foo"), c.resolve("foo"));
});

test("service locator", () => {
  clearServices();
  registerService("svc", { name: "svc" });
  assert.equal(getService("svc").name, "svc");
});

test("registry", () => {
  const r = createRegistry();
  r.register("a", 1).register("b", 2);
  assert.equal(r.get("a"), 1);
  assert.equal(r.size(), 2);
});

test("factory", () => {
  const f = createFactory({ dog: (name) => ({ type: "dog", name }) });
  assert.equal(f("dog", "Rex").name, "Rex");
  assert.throws(() => f("cat"));
});
