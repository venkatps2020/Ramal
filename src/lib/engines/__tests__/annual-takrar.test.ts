import { describe, it, expect } from "vitest";
import { auditChart, gradeAttempt, iterateTakrar, reseed } from "@/lib/engines/annual-takrar";
import { buildPrashnaKundali } from "@/lib/engines/kundali";
import { patternsEqual } from "@/lib/engines/figure";
import { patternToFigureId } from "@/lib/engines/casting";
import type { FourIds } from "@/lib/engines/casting";

describe("Iterative Takrar annual forecast (Module 2)", () => {
  it("re-seeds H1-H4 from the previous H13, H10, H11, H14", () => {
    const { chart } = buildPrashnaKundali([2, 8, 4, 9]);
    expect(reseed(chart)).toEqual([13, 10, 11, 14].map((h) => patternToFigureId(chart[h])));
    const run = iterateTakrar([2, 8, 4, 9]);
    expect(run.attempts[1].seed).toEqual(reseed(run.attempts[0].chart));
  });
  it("requires all four pairs: a partial match does not converge", () => {
    for (let a = 1; a <= 16; a++) {
      const { chart } = buildPrashnaKundali([a, 3, 5, 7]);
      const audit = auditChart(chart);
      const n = audit.pairs.filter((p) => p.match).length;
      expect(audit.allMatch).toBe(n === 4);
    }
  });
  it("converges for every possible cast, the last attempt matching all four pairs", () => {
    for (let a = 1; a <= 16; a += 3)
      for (let b = 1; b <= 16; b++)
        for (let c = 1; c <= 16; c += 2)
          for (let d = 1; d <= 16; d++) {
            const run = iterateTakrar([a, b, c, d] as FourIds);
            expect(run.convergedAt).not.toBeNull();
            const last = run.attempts[run.attempts.length - 1].chart;
            expect(patternsEqual(last[1], last[13]) && patternsEqual(last[2], last[10]) && patternsEqual(last[3], last[11]) && patternsEqual(last[4], last[14])).toBe(true);
          }
  });
  it("grades by attempt number", () => {
    expect(gradeAttempt(1).tone).toBe("great");
    expect(gradeAttempt(5).tone).toBe("avg");
    expect(gradeAttempt(6).tone).toBe("hard");
    expect(gradeAttempt(9).tone).toBe("hard");
  });
});
