import { describe, it, expect } from "vitest";
import { banReasons } from "@/lib/engines/ban";
import { buildPrashnaKundali, getFigurePattern } from "@/lib/engines/kundali";
import { addFigure } from "@/lib/engines/figure";
import { runPrediction } from "@/lib/engines/predict";
import type { PrashnaChart } from "@/lib/types";

function chartWith(over: Record<number, number>): PrashnaChart {
  const c: PrashnaChart = {};
  for (let h = 1; h <= 16; h++) c[h] = getFigurePattern(over[h] ?? 2);
  return c;
}

describe("Amavasya / Purnima labels follow the Final Ramal book p. 98", () => {
  it("Jamaat (four Rekhas) = Amavasya, Tariq (four Bindus) = Purnima", () => {
    expect(banReasons(chartWith({ 15: 4 }))).toEqual([expect.objectContaining({ place: 15, figureName: "Jamaat", moonPhase: "Amavasya" })]);
    expect(banReasons(chartWith({ 1: 16 }))).toEqual([expect.objectContaining({ place: 1, figureName: "Tariq", moonPhase: "Purnima" })]);
    expect(banReasons(chartWith({}))).toEqual([]);
  });
  it("agrees with the engine's guard for every draw", () => {
    for (let a = 1; a <= 16; a++)
      for (let b = 1; b <= 16; b += 2)
        for (let c = 1; c <= 16; c += 3) {
          const { chart, status } = buildPrashnaKundali([a, b, c, 9]);
          if (status === "CALCULATION_ERROR") continue;
          expect(banReasons(chart).length > 0).toBe(status === "CANT_PREDICT_TODAY");
        }
  });
  it("the trace names the figure and the moon phase", () => {
    const r = runPrediction({ draw: { figureIds: [1, 2, 3, 4] }, questionHouse: 7, questionType: "AGAM" });
    expect(r.status).toBe("CANT_PREDICT_TODAY");
    expect(r.trace.find((t) => t.label === "Validation guards")!.detail).toMatch(/Place 15 holds Tariq .* Purnima/);
  });
});

describe("Inqilab result keeps the original chart and the four formulas", () => {
  it("records H13+H1, H14+H4, H15+H7, H16+H10 of the original chart", () => {
    const draw: [number, number, number, number] = [1, 1, 4, 9];
    const original = buildPrashnaKundali(draw).chart;
    const r = runPrediction({ draw: { figureIds: draw }, questionHouse: 7, questionType: "AGAM", inqilab: true });
    expect(r.inqilabApplied).toBe(true);
    expect(r.originalChart).toEqual(original);
    expect(r.inqilabSteps!.map((s) => [s.newHouse, s.a, s.b])).toEqual([[1, 13, 1], [2, 14, 4], [3, 15, 7], [4, 16, 10]]);
    for (const s of r.inqilabSteps!) {
      expect(s.result).toEqual(addFigure(original[s.a], original[s.b]));
      expect(r.chart![s.newHouse]).toEqual(s.result);
    }
    expect(["YES", "NO"]).toContain(r.status);
  });
  it("a ban that repeats after Inqilab is reported, and the trace says the reading is abandoned", () => {
    const r = runPrediction({ draw: { figureIds: [4, 4, 4, 4] }, questionHouse: 7, questionType: "AGAM", inqilab: true });
    expect(r.status).toBe("CANT_PREDICT_TODAY");
    expect(r.originalChart).not.toBeNull();
    expect(r.trace.find((t) => t.label === "Validation guards")!.detail).toMatch(/abandoned/);
  });
});
