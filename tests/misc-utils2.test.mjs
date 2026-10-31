import { test } from "node:test";
import assert from "node:assert/strict";
import { hexToRgb, lighten, contrastText } from "../src/lib/color-utils.js";
import { round, formatCompact, percentage } from "../src/lib/number-utils.js";
import { formatDuration, isExpired } from "../src/lib/time-utils.js";
import { getFileExtension, formatFileSize } from "../src/lib/file-utils.js";

test("color utils", () => {
  assert.deepEqual(hexToRgb("#ff0000"), { r: 255, g: 0, b: 0 });
  assert.equal(contrastText("#ffffff"), "#000");
  assert.ok(lighten("#000000", 0.5).startsWith("#"));
});

test("number utils", () => {
  assert.equal(round(1.2345, 2), 1.23);
  assert.equal(formatCompact(1500), "1.5K");
  assert.equal(percentage(1, 4), 25);
});

test("time utils", () => {
  assert.equal(formatDuration(3661000), "1h 1m 1s");
  assert.equal(isExpired(Date.now() - 10000, 5000), true);
});

test("file utils", () => {
  assert.equal(getFileExtension("a.PNG"), "png");
  assert.equal(formatFileSize(1024), "1.0 KB");
});
