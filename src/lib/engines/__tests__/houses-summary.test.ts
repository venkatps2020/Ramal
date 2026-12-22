import { describe, it, expect } from "vitest";
import { HOUSE_SUMMARY } from "@/lib/data/houses-summary";
import { FIGURES } from "@/lib/data/figures";

describe("Houses Summary data", () => {
  it("covers houses 1-12, each with its own fixed shakal number", () => {
    for (let h = 1; h <= 12; h++) {
      const s = HOUSE_SUMMARY[h];
      expect(s, `house ${h}`).toBeDefined();
      expect(s.fixedShakal).toContain(`(#${h})`);
      expect(FIGURES.find((f) => f.id === h)).toBeDefined();
      expect(s.significations.length).toBeGreaterThan(5);
      expect(s.student.length + s.classical.length).toBeGreaterThan(8);
      expect(s.quick.length, `house ${h} quick`).toBeGreaterThan(4);
    }
  });

  it("follows the Final book where the summary disagreed (House 9 domestic travel, House 10 son's illness)", () => {
    expect(HOUSE_SUMMARY[9].significations.join(" ")).not.toMatch(/leaving one's home country/);
    expect(HOUSE_SUMMARY[10].significations.join(" ")).toMatch(/illness of a son/i);
  });
});
