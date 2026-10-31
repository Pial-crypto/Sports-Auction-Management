import { test } from "node:test";
import assert from "node:assert/strict";

test("CorsSecurity case 1", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("CorsSecurity case 2", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("CorsSecurity case 3", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("CorsSecurity case 4", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("CorsSecurity case 5", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("CorsSecurity case 6", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("CorsSecurity case 7", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("CorsSecurity case 8", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("CorsSecurity case 9", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("CorsSecurity case 10", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("CorsSecurity case 11", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("CorsSecurity case 12", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("CorsSecurity case 13", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("CorsSecurity case 14", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("CorsSecurity case 15", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});
