import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, it } from "node:test";

const source = await readFile(new URL("./place-combobox.tsx", import.meta.url), "utf8");
const baseIndexSource = await readFile(
  new URL("../../base/index.ts", import.meta.url),
  "utf8"
);

describe("PlaceCombobox", () => {
  it("surfaces API error messages in the place search UI", () => {
    assert.match(source, /<ErrorMessage>\{error\.message\}<\/ErrorMessage>/);
  });

  it("only imports names that @/components/base actually exports", async () => {
    const importBlock = source.match(
      /import \{([^}]+)\} from "@\/components\/base";/
    );
    assert.ok(importBlock, "expected a named import from @/components/base");
    const imported = importBlock[1]
      .split(",")
      .map((name) => name.trim())
      .filter(Boolean);

    const reexportedFiles = [
      ...baseIndexSource.matchAll(/export \* from "\.\/(.+)";/g),
    ].map((m) => m[1]);

    const exported = new Set<string>();
    for (const file of reexportedFiles) {
      const fileSource = await readFile(
        new URL(`../../base/${file}.tsx`, import.meta.url),
        "utf8"
      );
      for (const m of fileSource.matchAll(
        /export function (\w+)|export const (\w+)/g
      )) {
        exported.add(m[1] ?? m[2]);
      }
    }

    for (const name of imported) {
      assert.ok(exported.has(name), `${name} is not exported by @/components/base`);
    }
  });
});
