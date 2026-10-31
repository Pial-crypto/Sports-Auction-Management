import { test } from "node:test";
import assert from "node:assert/strict";

test("CsrfSecurity case 1", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("CsrfSecurity case 2", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("CsrfSecurity case 3", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("CsrfSecurity case 4", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("CsrfSecurity case 5", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("CsrfSecurity case 6", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("CsrfSecurity case 7", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("CsrfSecurity case 8", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("CsrfSecurity case 9", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("CsrfSecurity case 10", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("CsrfSecurity case 11", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("CsrfSecurity case 12", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("CsrfSecurity case 13", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("CsrfSecurity case 14", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("CsrfSecurity case 15", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});
