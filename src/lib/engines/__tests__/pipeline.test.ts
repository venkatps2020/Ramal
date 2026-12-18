import { describe, it, expect } from "vitest";
import { runPrediction } from "@/lib/engines/predict";
import { calculateQuestion } from "@/lib/engines/prediction";
import { buildPrashnaKundali } from "@/lib/engines/kundali";

// runPrediction is what the page calls. These guard against it dropping options that calculateQuestion supports
// (a regression found in the 2026-12-18 browser check: the page ignored Direct and every scenario formula).
const DRAWS: [number, number, number, number][] = [[2, 8, 4, 9], [3, 6, 10, 12], [5, 5, 11, 14], [1, 7, 13, 2]];

describe("runPrediction passes method and formula through to the judgement", () => {
  it("multi-house formulas reach the engine", () => {
    for (const d of DRAWS) {
      for (const f of [[12, 10, 1], [7, 12, 1], [5, 8, 15], [1, 5, 9, 13]]) {
        const r = runPrediction({ draw: { figureIds: d }, questionHouse: f[0] === 1 ? 13 : 12, questionType: "NIRGAM", formulaHouses: f });
        if (r.status !== "YES" && r.status !== "NO") continue;
        expect(r.formulaHouses).toEqual(f);
      }
    }
  });

  it("the Direct method reaches the engine", () => {
    for (const d of DRAWS) {
      const r = runPrediction({ draw: { figureIds: d }, questionHouse: 4, questionType: "AGAM", method: "DIRECT" });
      if (r.status !== "YES" && r.status !== "NO") continue;
      expect(r.formulaHouses).toEqual([4]);
      expect(r.resultFigure).toEqual(r.chart![4]);
    }
  });

  it("agrees with calculateQuestion for every house, method and type", () => {
    for (const d of DRAWS) {
      const { chart, status } = buildPrashnaKundali(d);
      if (status !== "OK") continue;
      for (let h = 1; h <= 16; h++)
        for (const method of ["AUTO", "DIRECT", "ADD_H1"] as const)
          for (const type of ["AGAM", "NIRGAM"] as const) {
            const r = runPrediction({ draw: { figureIds: d }, questionHouse: h, questionType: type, method });
            const j = calculateQuestion(h, type, chart, { method });
            expect(r.status, `${d} H${h} ${method} ${type}`).toBe(j.status);
            expect(r.formulaHouses).toEqual(j.formulaHouses);
          }
    }
  });
});
