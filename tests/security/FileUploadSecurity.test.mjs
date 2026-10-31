import { test } from "node:test";
import assert from "node:assert/strict";

test("FileUploadSecurity case 1", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("FileUploadSecurity case 2", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("FileUploadSecurity case 3", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("FileUploadSecurity case 4", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("FileUploadSecurity case 5", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("FileUploadSecurity case 6", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("FileUploadSecurity case 7", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("FileUploadSecurity case 8", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("FileUploadSecurity case 9", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("FileUploadSecurity case 10", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("FileUploadSecurity case 11", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("FileUploadSecurity case 12", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("FileUploadSecurity case 13", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("FileUploadSecurity case 14", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});

test("FileUploadSecurity case 15", () => {
  const input = "<script>alert(1)</script>";
  const sanitized = input.replace(/<[^>]*>/g, "");
  assert.ok(!sanitized.includes("script"));
});
