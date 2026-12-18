import { describe, it, expect } from "vitest";
import { advanceHouse, resolveChain } from "@/lib/engines/chaining";
import { inqilabMotherFigureIds } from "@/lib/engines/inqilab";
import { buildPrashnaKundali } from "@/lib/engines/kundali";
import { addFigure } from "@/lib/engines/figure";
import { getFigurePattern } from "@/lib/engines/kundali";
import { runPrediction } from "@/lib/engines/predict";

// Examples from Ramal_Shastra_Notes_Final.docx section 9.2.
describe("relationship chaining (Start + N - 1, wrapping at 16)", () => {
  it("Child's disease: child = 5, disease = 6 houses -> 10", () => {
    expect(advanceHouse(5, 6)).toBe(10);
  });
  it("Father's younger brother: 4 then +3 -> 6", () => {
    expect(resolveChain(4, [3]).final).toBe(6);
  });
  it("Son's job: job = 10, son = 5 houses -> 14", () => {
    expect(advanceHouse(10, 5)).toBe(14);
  });
  it("Husband's job: job = 10, husband = 7 houses -> 16", () => {
    expect(advanceHouse(10, 7)).toBe(16);
  });
  it("Long chain: job 10 -> younger sister (+3) = 12 -> husband (+7) = 2", () => {
    expect(resolveChain(10, [3, 7])).toEqual({ path: [10, 12, 2], final: 2 });
  });
  it("Chacha's marriage: marriage 7 -> father (+4) = 10 -> younger brother (+3) = 12", () => {
    expect(resolveChain(7, [4, 3]).final).toBe(12);
  });
  it("rejects out-of-range input", () => {
    expect(() => advanceHouse(0, 3)).toThrow();
    expect(() => advanceHouse(3, 17)).toThrow();
  });
});

describe("Inqilab re-cast", () => {
  it("uses H1=H13+H1, H2=H14+H4, H3=H15+H7, H4=H16+H10", () => {
    const { chart } = buildPrashnaKundali([2, 8, 4, 9]);
    const ids = inqilabMotherFigureIds(chart);
    const expected = [
      addFigure(chart[13], chart[1]),
      addFigure(chart[14], chart[4]),
      addFigure(chart[15], chart[7]),
      addFigure(chart[16], chart[10]),
    ];
    expect(ids.map(getFigurePattern)).toEqual(expected);
  });

  it("turns a Place-15/1 four-identical (blocked) draw into a readable chart in most cases, and never throws", () => {
    let blocked = 0;
    let rescued = 0;
    for (let a = 1; a <= 16; a++)
      for (let b = 1; b <= 16; b++)
        for (let c = 1; c <= 16; c++)
          for (let d = 1; d <= 16; d++) {
            const plain = runPrediction({ draw: { figureIds: [a, b, c, d] }, questionHouse: 7, questionType: "AGAM" });
            if (plain.status !== "CANT_PREDICT_TODAY") continue;
            blocked++;
            const recast = runPrediction({ draw: { figureIds: [a, b, c, d] }, questionHouse: 7, questionType: "AGAM", inqilab: true });
            expect(recast.inqilabApplied).toBe(true);
            expect(recast.motherFigureIds).toHaveLength(4);
            if (recast.status === "YES" || recast.status === "NO") rescued++;
          }
    expect(blocked).toBeGreaterThan(0);
    expect(rescued).toBeGreaterThan(0);
  });

  it("does not change a readable chart's drawn figures when inqilab is off", () => {
    const r = runPrediction({ draw: { figureIds: [2, 8, 4, 9] }, questionHouse: 7, questionType: "NIRGAM" });
    expect(r.inqilabApplied).toBe(false);
    expect(r.motherFigureIds).toEqual([2, 8, 4, 9]);
  });
});
