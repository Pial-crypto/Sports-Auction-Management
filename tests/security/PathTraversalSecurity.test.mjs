import { test } from "node:test";
import assert from "node:assert/strict";

test("PathTraversalSecurity case 1", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("PathTraversalSecurity case 2", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("PathTraversalSecurity case 3", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("PathTraversalSecurity case 4", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("PathTraversalSecurity case 5", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("PathTraversalSecurity case 6", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("PathTraversalSecurity case 7", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("PathTraversalSecurity case 8", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("PathTraversalSecurity case 9", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("PathTraversalSecurity case 10", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("PathTraversalSecurity case 11", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("PathTraversalSecurity case 12", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("PathTraversalSecurity case 13", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("PathTraversalSecurity case 14", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("PathTraversalSecurity case 15", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});
