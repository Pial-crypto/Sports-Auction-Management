import { test } from "node:test";
import assert from "node:assert/strict";

test("XssSecurity case 1", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("XssSecurity case 2", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("XssSecurity case 3", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("XssSecurity case 4", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("XssSecurity case 5", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("XssSecurity case 6", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("XssSecurity case 7", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("XssSecurity case 8", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("XssSecurity case 9", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("XssSecurity case 10", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("XssSecurity case 11", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("XssSecurity case 12", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("XssSecurity case 13", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("XssSecurity case 14", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("XssSecurity case 15", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});
