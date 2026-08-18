import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, it } from "node:test";

const source = await readFile(new URL("./calculator.tsx", import.meta.url), "utf8");

describe("Calculator", () => {
  it("gives arrivalTime a default value so its native input starts controlled", () => {
    // Without a default, react-hook-form's field.value starts undefined and
    // flows straight into <Input value={...}>, flipping the datetime input
    // from uncontrolled to controlled once a value is picked (React warning).
    const defaultValuesBlock = source.match(/defaultValues:\s*\{([^}]+)\}/);
    assert.ok(defaultValuesBlock, "expected a defaultValues object in useForm()");
    assert.match(defaultValuesBlock[1], /arrivalTime:/);
  });
});
