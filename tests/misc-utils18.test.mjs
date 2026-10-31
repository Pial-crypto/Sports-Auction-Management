import { test } from "node:test";
import assert from "node:assert/strict";
import { typeOf, isObjectType } from "../src/lib/type-checker.js";
import { assertDefined, assertString } from "../src/lib/guard.js";
import { buildSchema } from "../src/lib/schema-builder.js";
import { rules, applyRules } from "../src/lib/validator-rules.js";

test("type checker", () => {
  assert.equal(typeOf([]), "array");
  assert.equal(typeOf(null), "null");
  assert.equal(isObjectType({}), true);
});

test("guard", () => {
  assert.equal(assertDefined(5), 5);
  assert.throws(() => assertDefined(null));
  assert.throws(() => assertString(123));
});

test("schema builder", () => {
  const schema = buildSchema([{ name: "age", type: "number", required: true, min: 0 }]);
  assert.equal(schema.validate({ age: 5 }).valid, true);
  assert.equal(schema.validate({}).valid, false);
});

test("validator rules", () => {
  assert.equal(applyRules("a@b.com", [rules.email()]), true);
  assert.equal(applyRules("bad", [rules.email()]), "Invalid email");
});
