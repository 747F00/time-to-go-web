import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, it } from "node:test";

const source = await readFile(new URL("./combobox.tsx", import.meta.url), "utf8");

describe("Combobox", () => {
  it("renders as a real element so react-hook-form can forward ref/onBlur to it", () => {
    // Headless.Combobox defaults to rendering a Fragment, which throws when a
    // caller (e.g. react-hook-form's Controller) spreads ref/onBlur onto it.
    assert.match(source, /<Headless\.Combobox[\s\S]*?\bas="[^"]+"/);
  });
});
