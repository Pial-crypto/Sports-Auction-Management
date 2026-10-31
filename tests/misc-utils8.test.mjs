import { test } from "node:test";
import assert from "node:assert/strict";
import { Schema, string, number, email } from "../src/lib/validator-schema.js";
import { createFieldValidator } from "../src/lib/field-validator.js";
import { createFormValidator } from "../src/lib/form-validator.js";
import { toNumber, toBoolean, toArray } from "../src/lib/coercion.js";

test("schema validation", () => {
  const schema = new Schema({ name: string({ required: true, min: 2 }), age: number({ min: 0 }), email: email({ required: true }) });
  const r = schema.validate({ name: "Pial", age: "25", email: "p@test.com" });
  assert.equal(r.valid, true);
  assert.equal(r.value.age, 25);
  const r2 = schema.validate({ name: "P", email: "bad" });
  assert.equal(r2.valid, false);
});

test("field validator", () => {
  const v = createFieldValidator({ email: { required: true, type: "email" } });
  assert.equal(v("email", "a@b.com").valid, true);
  assert.equal(v("email", "").valid, false);
});

test("form validator", () => {
  const v = createFormValidator({ name: { required: true, minLength: 2 } });
  assert.equal(v.validateAll({ name: "ab" }).valid, true);
  assert.equal(v.validateAll({ name: "a" }).valid, false);
});

test("coercion", () => {
  assert.equal(toNumber("42"), 42);
  assert.equal(toBoolean("true"), true);
  assert.deepEqual(toArray(5), [5]);
});
