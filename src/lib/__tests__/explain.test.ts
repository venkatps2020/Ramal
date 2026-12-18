import { describe, it, expect } from "vitest";
import { runPrediction } from "@/lib/engines/predict";
import { buildPrashnaKundali } from "@/lib/engines/kundali";
import { castByCircles, castByLastDigits, castByNumbers } from "@/lib/engines/casting";
import { FIGURES } from "@/lib/data/figures";
import {
  explainCastCard,
  explainChart,
  explainNumberMethod,
  explainQuickDuration,
  explainResult,
  explainTiming,
  figureText,
} from "@/lib/explain";

const name = (id: number) => FIGURES.find((f) => f.id === id)!.sourceName;

describe("explanations agree with the engines", () => {
  it("each of the 16 places is explained with the figure the chart actually holds", () => {
    for (const draw of [[2, 8, 4, 9], [2, 13, 14, 5], [1, 16, 7, 3]] as [number, number, number, number][]) {
      const { chart } = buildPrashnaKundali(draw);
      const rows = explainChart(chart, draw);
      expect(rows).toHaveLength(16);
      for (const r of rows) {
        expect(r.figure).toBe(figureText(chart[r.place]));
        // Places 9-16: the last line of the working states the same result.
        if (r.place >= 9) expect(r.detail[r.detail.length - 1]).toBe(`Result: ${figureText(chart[r.place])}.`);
      }
      expect(rows[8].how).toMatch(/H1 \+ H2/);
      expect(rows[15].how).toMatch(/H15 \+ H1/);
    }
  });

  it("the result explanation ends with the same Yes/No the engine gave, for every house and both types", () => {
    for (const draw of [[2, 8, 4, 9], [3, 6, 10, 12], [5, 5, 11, 14]] as [number, number, number, number][]) {
      for (let house = 1; house <= 16; house++) {
        for (const type of ["AGAM", "NIRGAM"] as const) {
          const r = runPrediction({ draw: { figureIds: draw }, questionHouse: house, questionType: type });
          if (r.status !== "YES" && r.status !== "NO") continue;
          const text = explainResult(r, house, type).join(" ");
          expect(text, `house ${house} ${type}`).toMatch(r.status === "YES" ? /Yes/ : /No\b/);
          if (r.sthanBali) expect(text).toMatch(/Sthir/);
        }
      }
    }
  });

  it("timing explanation reproduces the engine's normalised total", () => {
    let checked = 0;
    for (let a = 1; a <= 16 && checked < 40; a++)
      for (let b = 1; b <= 16 && checked < 40; b += 3) {
        const r = runPrediction({ draw: { figureIds: [a, b, 4, 9] }, questionHouse: 7, questionType: "AGAM" });
        if (!r.timing || r.timing.unavailable || r.timing.noPlaceMatch) continue;
        const lines = explainTiming(r.timing, r.resultFigure!);
        expect(lines[lines.length - 1]).toContain(`${r.timing.totalYears}y ${r.timing.totalMonths}m ${r.timing.totalDays}d`);
        checked++;
      }
    expect(checked).toBeGreaterThan(5);
  });

  it("quick-duration explanation states the engine's count and unit", () => {
    for (const shortTiming of [false, true]) {
      const r = runPrediction({ draw: { figureIds: [2, 8, 4, 9] }, questionHouse: 7, questionType: "NIRGAM", shortTiming });
      const lines = explainQuickDuration(r.quickDuration!, r.resultFigure!);
      expect(lines[0]).toMatch(new RegExp(`-> ${r.quickDuration!.count}\\.$`));
      expect(lines[1]).toContain(r.quickDuration!.unitLabel);
    }
  });

  it("number-casting working names the same cards the casting engine picks", () => {
    const four = [25, 17, 19, 64];
    castByNumbers(four as [number, number, number, number]).forEach((id, i) => {
      expect(explainNumberMethod("NUMBERS", four)[i]).toContain(name(id));
    });
    const circles = [19, 20, 20, 27];
    castByCircles(circles as [number, number, number, number]).forEach((id, i) => {
      expect(explainNumberMethod("CIRCLES", circles)[i]).toContain(`#${id} ${name(id)}`);
    });
    const sixteen = [47, 82, 19, 304, 12, 55, 68, 91, 76, 40, 23, 88, 13, 29, 44, 57];
    castByLastDigits(sixteen).forEach((id, i) => {
      expect(explainNumberMethod("DIGITS", sixteen)[i]).toContain(`#${id} ${name(id)}`);
    });
  });

  it("dice and card explanations give the figure's pattern and name", () => {
    expect(explainCastCard("DICE", 1)).toMatch(/Fire 1 dot \(Bindu\), Air 2 dots \(Rekha\).*#1 Lahyan/);
    expect(explainCastCard("CARDS", 9)).toContain("Bayaz");
  });
});
