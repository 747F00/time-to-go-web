import assert from "node:assert/strict";
import { describe, it } from "node:test";

const { formatDurationMinutes } = await import("./duration.ts");

describe("formatDurationMinutes", () => {
  it("converts seconds into whole minutes", () => {
    assert.equal(formatDurationMinutes(120), "2분");
    assert.equal(formatDurationMinutes(90), "2분");
  });

  it("rounds partial minutes up", () => {
    assert.equal(formatDurationMinutes(61), "2분");
    assert.equal(formatDurationMinutes(1), "1분");
  });

  it("returns 0분 for non-positive durations", () => {
    assert.equal(formatDurationMinutes(0), "0분");
    assert.equal(formatDurationMinutes(-30), "0분");
    assert.equal(formatDurationMinutes(NaN), "0분");
  });
});
