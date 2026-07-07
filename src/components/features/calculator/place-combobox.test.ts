import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, it } from "node:test";

const source = await readFile(new URL("./place-combobox.tsx", import.meta.url), "utf8");

describe("PlaceCombobox", () => {
  it("surfaces API error messages in the place search UI", () => {
    assert.match(source, /<ErrorMessage>\{error\.message\}<\/ErrorMessage>/);
  });
});
