import { test } from "node:test";
import assert from "node:assert/strict";
import { createObservable } from "../src/lib/observable.js";
import { createStateMachine } from "../src/lib/state-machine.js";
import { compose } from "../src/lib/middleware-compose.js";
import { composeValidators, required, minLength } from "../src/lib/validator-compose.js";

test("observable", () => {
  const o = createObservable(0);
  let seen = null;
  o.subscribe((v) => { seen = v; });
  o.set(5);
  assert.equal(o.get(), 5);
  assert.equal(seen, 5);
});

test("state machine", () => {
  const sm = createStateMachine({
    initial: "idle",
    states: ["idle", "running"],
    transitions: { idle: { start: "running" }, running: { stop: "idle" } },
  });
  assert.equal(sm.send("start"), "running");
  assert.equal(sm.can("stop"), true);
  assert.throws(() => sm.send("start"));
});

test("compose middleware", async () => {
  const calls = [];
  const mw = compose([
    async (ctx, next) => { calls.push("a-before"); await next(); calls.push("a-after"); },
  ]);
  await mw({}, async () => { calls.push("handler"); });
  assert.deepEqual(calls, ["a-before", "handler", "a-after"]);
});

test("validator compose", () => {
  const v = composeValidators(required("name"), minLength("name", 3));
  assert.equal(v({ name: "ab" }).valid, false);
  assert.equal(v({ name: "abcd" }).valid, true);
});
