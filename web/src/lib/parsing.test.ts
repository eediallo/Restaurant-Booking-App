import { it, expect, describe } from "vitest";
import { isRecord, isString, isNumber } from "./parsing";

describe("isRecord", () => {
  it.each([[{ a: 1, b: 3 }], [{ name: "Alice", country: "UK" }], [{}]])(
    "returns true for plain object %o",
    (input) => {
      expect(isRecord(input)).toBe(true);
    },
  );

  it.each([[null], [undefined], [() => {}], [[]], ["Alice"], [41]])(
    "returns false for non-record %o",
    (input) => {
      expect(isRecord(input)).toBe(false);
    },
  );
});

describe("isString", () => {
  it("returns true for valid string", () => {
    expect(isString("Hello")).toBe(true);
  });

  it.each([[12], [{ a: 1, b: 2 }], [[]], [() => 12]])(
    "returns false for non-strings",
    (input) => {
      expect(isString(input)).toBe(false);
    },
  );
});

describe("isNumber", () => {
  it("returns true for a valid number", () => {
    expect(isNumber(200)).toBe(true);
  });

  it.each([["test"], [{ a: 1, b: 2 }], [[]], [() => 12]])(
    "returns false for non-valid numbers",
    (input) => {
      expect(isNumber(input)).toBe(false);
    },
  );
});
