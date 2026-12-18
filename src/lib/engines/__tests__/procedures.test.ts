import { describe, it, expect } from "vitest";
import { NOTES_QUESTIONS } from "@/lib/data/notes-questions";
import { TECHNIQUES, CATEGORY } from "@/lib/data/technique-tables";
import { NOTES_MATRIX } from "@/lib/data/notes-matrix";
import { buildPrashnaKundali, getFigurePattern } from "@/lib/engines/kundali";
import { fiveStepInvestmentCheck, isGuided, runProcedure } from "@/lib/engines/procedures";
import type { PrashnaChart } from "@/lib/types";

const GUIDED = NOTES_QUESTIONS.filter(isGuided);
const q = (house: number, no: number) => NOTES_QUESTIONS.find((x) => x.house === house && x.no === no)!;

/** A chart with every place Jamaat (#4, Mercury) except the overrides. */
function chartWith(over: Record<number, number>): PrashnaChart {
  const c: PrashnaChart = {};
  for (let h = 1; h <= 16; h++) c[h] = getFigurePattern(over[h] ?? 4);
  return c;
}

describe("guided procedures", () => {
  it("covers all 108 guided questions", () => {
    expect(GUIDED).toHaveLength(108);
    const { chart } = buildPrashnaKundali([2, 8, 4, 9]);
    for (const g of GUIDED) {
      const r = runProcedure(g, chart);
      expect(r, `${g.house}.${g.no}`).not.toBeNull();
      expect(r!.headline.length).toBeGreaterThan(2);
      expect(["FULL", "PARTIAL", "DERIVED"]).toContain(r!.coverage);
      if (r!.coverage !== "FULL") expect(r!.coverageNote, `${g.house}.${g.no}`).toBeTruthy();
    }
  });

  it("never throws and always answers across a sweep of draws", () => {
    for (let a = 1; a <= 16; a += 3)
      for (let b = 1; b <= 16; b += 2)
        for (let c = 1; c <= 16; c += 3)
          for (let d = 1; d <= 16; d += 2) {
            const { chart } = buildPrashnaKundali([a, b, c, d]);
            for (const g of GUIDED) expect(runProcedure(g, chart)).not.toBeNull();
          }
  });

  it("returns null for plain Yes/No questions", () => {
    const { chart } = buildPrashnaKundali([2, 8, 4, 9]);
    expect(runProcedure(q(1, 1), chart)).toBeNull();
  });

  describe("5-step H9 & H2 investment check", () => {
    it("FULL PROFIT when both lords repeat in the kendra houses", () => {
      // H9 Bayaz (Moon), H2 Lahyan (Jupiter); H1 Lahyan (Jupiter) and H4 Bayaz (Moon) are kendra houses.
      const r = fiveStepInvestmentCheck(chartWith({ 9: 9, 2: 1, 1: 1, 4: 9 }));
      expect(r.headline).toMatch(/FULL PROFIT/);
    });
    it("AVERAGE when the lords repeat only in the panapara houses", () => {
      // H2 is itself a panapara house, so Jupiter repeats there; Moon at H5.
      const r = fiveStepInvestmentCheck(chartWith({ 9: 9, 2: 1, 5: 9, 1: 4, 4: 4, 7: 4, 10: 4 }));
      expect(r.headline).toMatch(/AVERAGE/);
    });
    it("falls back to H9 + H2 when no group holds both lords", () => {
      const r = fiveStepInvestmentCheck(chartWith({ 9: 9, 2: 1, 3: 4 }));
      expect(r.lines.join(" ")).toMatch(/Step 5|loss|LOSS|AVERAGE|FULL/);
    });
  });

  describe("House 15 checks", () => {
    it("parity audit passes for any figure with an even number of bindus", () => {
      const r = runProcedure(q(15, 2), chartWith({ 15: 16 }))!;
      expect(r.headline).toMatch(/Even/);
    });
    it("timing filter bans a four-identical House 15 or House 1", () => {
      expect(runProcedure(q(15, 3), chartWith({ 15: 16 }))!.headline).toMatch(/Do not read today/);
      expect(runProcedure(q(15, 3), chartWith({ 15: 4 }))!.headline).toMatch(/Do not read today/);
      expect(runProcedure(q(15, 3), chartWith({ 15: 10, 1: 1 }))!.headline).toMatch(/No ban/);
    });
  });

  describe("witness anatomy checks", () => {
    it("auspicious witness figure confirms; inauspicious is shaky", () => {
      expect(runProcedure(q(13, 14), chartWith({ 13: 1 }))!.headline).toMatch(/rock-solid/); // Lahyan: Extremely Auspicious
      expect(runProcedure(q(13, 14), chartWith({ 13: 3 }))!.headline).toMatch(/shaky/); // Qabz-ul-Kharij: Extremely Inauspicious
    });
  });

  describe("technique tables", () => {
    it("only list figures 1-16", () => {
      for (const t of TECHNIQUES) for (const r of t.rows) for (const id of r.ids) expect(id >= 1 && id <= 16).toBe(true);
    });
    it("full-coverage techniques give every figure exactly one row", () => {
      for (const key of ["H3_STUDENT_BEHAVIOR", "H3_EXAM", "H7_LOYALTY", "H7_DIRECTION", "H4_LOST_ITEM", "H8_MODE", "H5_CUSTODY", "H4_PROPERTY_DIVISION", "H4_DEATH_MANNER"]) {
          const t = TECHNIQUES.find((x) => x.key === key)!;
          for (let id = 1; id <= 16; id++) {
            const n = t.rows.filter((r) => r.ids.includes(id)).length;
            expect(n, `${key} #${id}`).toBe(1);
          }
        }
    });
    it("the notes' categories partition the 16 figures", () => {
      const all = Object.values(CATEGORY).flat().sort((a, b) => a - b);
      expect(all).toEqual(Array.from({ length: 16 }, (_, i) => i + 1));
    });
    it("a Direct technique read reports the table row for the figure in the house", () => {
      // 7.5 Spouse loyalty: figure 2 in H7 is "loyal, compatible & cooperative".
      expect(runProcedure(q(7, 5), chartWith({ 7: 2 }))!.headline).toMatch(/Loyal, compatible/);
      // 6.6 Delivery: figure 11 (Shubh Dakhil) in H6 is an easy C-section.
      expect(runProcedure(q(6, 6), chartWith({ 6: 11 }))!.headline).toMatch(/uncomplicated C-section/);
      // 12.1 Root cause: figure 7 in H12 is the spouse/partner.
      expect(runProcedure(q(12, 1), chartWith({ 12: 7 }))!.headline).toMatch(/life partner/);
    });
  });

  describe("other families", () => {
    it("Line / Dot questions use the first symbol of the combined figure", () => {
      // 2.2: H2 + H1. Both Jamaat (----) => ---- (Line) => 'Stays'.
      expect(runProcedure(q(2, 2), chartWith({}))!.headline).toBe("Stays");
      // H2 Tariq (0000) + H1 Jamaat (----) = 0000 (Dot) => 'Goes'.
      expect(runProcedure(q(2, 2), chartWith({ 2: 16 }))!.headline).toBe("Goes");
    });
    it("Inclusive chaining adds House 1 to the landing house", () => {
      const r = runProcedure(q(13, 26), chartWith({}))!;
      expect(r.lines.join(" ")).toMatch(/10 \+ 4 - 1 = 13/);
      expect(r.lines.join(" ")).toMatch(/H13 \+ H1/);
    });
    it("Classical placement reads the Chapter 10 matrix cell", () => {
      const r = runProcedure(q(13, 32), chartWith({ 13: 13 }))!;
      expect(r.headline).toBe(NOTES_MATRIX["13"]["13"]);
    });
    it("31-question index reports the Prastar", () => {
      const { chart } = buildPrashnaKundali([2, 13, 14, 5]);
      expect(runProcedure(q(15, 22), chart)!.headline).toMatch(/Prastar 93/);
    });
    it("trikona audits use the four-house formulas", () => {
      expect(runProcedure(q(13, 50), chartWith({}))!.title).toMatch(/H1 \+ H5 \+ H9 \+ H13/);
      expect(runProcedure(q(16, 50), chartWith({}))!.title).toMatch(/H4 \+ H8 \+ H12 \+ H16/);
    });
    it("foreign-job scenarios give both the Nirgam and Aagam readings", () => {
      const r = runProcedure(q(12, 4), chartWith({}))!;
      expect(r.headline).toMatch(/Nirgam reading.*Aagam reading/);
    });
  });
});
