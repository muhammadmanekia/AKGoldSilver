import { describe, expect, it } from "vitest";
import { formatPhone } from "../format";

describe("formatPhone", () => {
  it("formats 10 digits", () => {
    expect(formatPhone("2145551234")).toBe("(214) 555-1234");
  });
});
