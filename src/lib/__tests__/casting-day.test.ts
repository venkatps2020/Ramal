import { describe, it, expect } from "vitest";
import { castingDayNotice, tithi } from "@/lib/casting-day";

// Known new / full moons (UTC): 2024-04-08 18:21 new, 2024-04-23 23:49 full, 2025-01-29 12:36 new, 2025-03-14 06:55 full.
describe("lunar day (tithi)", () => {
  it("is Amavasya (30) in the hours before a new moon and 1 just after", () => {
    expect(tithi(new Date("2024-04-08T12:00:00Z"))).toBe(30);
    expect(tithi(new Date("2024-04-09T06:00:00Z"))).toBe(1);
    expect(tithi(new Date("2025-01-29T06:00:00Z"))).toBe(30);
  });
  it("is Purnima (15) in the hours before a full moon and 16 just after", () => {
    expect(tithi(new Date("2024-04-23T16:00:00Z"))).toBe(15);
    expect(tithi(new Date("2024-04-24T10:00:00Z"))).toBe(16);
    expect(tithi(new Date("2025-03-14T00:00:00Z"))).toBe(15);
  });
  it("first quarter is about tithi 8", () => {
    expect(tithi(new Date("2024-04-15T19:13:00Z"))).toBeGreaterThanOrEqual(7);
    expect(tithi(new Date("2024-04-15T19:13:00Z"))).toBeLessThanOrEqual(8);
  });
});
describe("casting-day notice", () => {
  it("warns (never blocks) on Amavasya, Purnima and Tuesday", () => {
    expect(castingDayNotice(new Date("2024-04-08T12:00:00Z")).messages.join(" ")).toMatch(/Amavasya/);
    expect(castingDayNotice(new Date("2024-04-23T16:00:00Z")).messages.join(" ")).toMatch(/Purnima/);
    const tue = new Date(2026, 11, 22, 12); // a Tuesday, local time
    expect(castingDayNotice(tue).messages.join(" ")).toMatch(/Tuesday/);
    const wed = castingDayNotice(new Date(2026, 11, 23, 12));
    expect(wed.messages.some((m) => /Tuesday/.test(m))).toBe(false);
  });
});
