import { describe, it, expect } from "vitest";
import { calculateQuestion, auspiciousnessClass } from "@/lib/engines/prediction";
import { getFigurePattern } from "@/lib/engines/kundali";
import { addFigure } from "@/lib/engines/figure";
import { FIGURES } from "@/lib/data/figures";
import type { PrashnaChart } from "@/lib/types";

function chartWith(over: Record<number, number>): PrashnaChart {
  const c: PrashnaChart = {};
  for (let h = 1; h <= 16; h++) c[h] = getFigurePattern(over[h] ?? 4);
  return c;
}

describe("witness houses 13-16 (notes 9.1, Final book pp. 71-80, Ramal-jyotish p. 1)", () => {
  it("a direct witness read is judged by auspiciousness, whatever the Agam/Nirgam type", () => {
    for (const type of ["AGAM", "NIRGAM"] as const) {
      // #1 Lahyan is Extremely Auspicious -> confirmed.
      const good = calculateQuestion(13, type, chartWith({ 13: 1 }));
      expect(good.judgedBy).toBe("WITNESS");
      expect(good.status).toBe("YES");
      // #3 Qabz-ul-Kharij is Extremely Inauspicious -> shaky.
      expect(calculateQuestion(13, type, chartWith({ 13: 3 })).status).toBe("NO");
      // #4 Jamaat is Moderate -> average, not confirmed.
      const mid = calculateQuestion(14, type, chartWith({ 14: 4 }));
      expect(mid.witnessQuality).toBe("MODERATE");
      expect(mid.status).toBe("NO");
    }
  });

  it("the house's own Sthir figure in a witness house is strong (Sthan Bali) even when it is inauspicious", () => {
    // #13 Naki is Moderately Inauspicious, but it is House 13's own figure.
    const r = calculateQuestion(13, "AGAM", chartWith({ 13: 13 }));
    expect(r.sthanBali).toBe(true);
    expect(r.status).toBe("YES");
  });

  it("witness houses read with + House 1 (inclusive chaining) keep the standard Agam/Nirgam test", () => {
    const r = calculateQuestion(13, "AGAM", chartWith({ 13: 1 }), { method: "ADD_H1" });
    expect(r.judgedBy).toBe("AGAM_NIRGAM");
    expect(r.formulaHouses).toEqual([13, 1]);
  });

  it("every figure falls in exactly one auspiciousness class", () => {
    const n = { SHUBH: 0, ASHUBH: 0, MODERATE: 0 };
    for (const f of FIGURES) n[auspiciousnessClass(f.pattern)]++;
    expect(n.SHUBH + n.ASHUBH + n.MODERATE).toBe(16);
    expect(n.MODERATE).toBe(2); // #4 Jamaat and #15 Ijtima
  });
});

describe("Sthan Bali uses the queried house, also in multi-house formulas (notes 2.2.2, Ramal-jyotish p. 6, Final book p. 323)", () => {
  it("H1 + H3 giving House 3's own figure (#3) is Sthan Bali for a House 3 question", () => {
    // Final book p. 323: siblings' happiness = H1 + H3; if Kabzatul Kharij (#3) comes, Sthan Bali.
    // #3 = 0-0-. H1 Jamaat (----) + H3 #3 (0-0-) = 0-0- = #3.
    const r = calculateQuestion(3, "AGAM", chartWith({ 3: 3 }));
    expect(r.resultFigure).toEqual(getFigurePattern(3));
    expect(r.sthanBali).toBe(true);
    expect(r.status).toBe("YES");
  });

  it("H7 + H12 + H1 is checked against House 12 (the queried house), not House 7 (the first house in the sum)", () => {
    // Make the sum equal House 12's own figure (#12 = 000-): H7 #12 + H12 Jamaat + H1 Jamaat = 000-.
    const chart = chartWith({ 7: 12 });
    const r = calculateQuestion(12, "AGAM", chart, { formulaHouses: [7, 12, 1] });
    expect(r.resultFigure).toEqual(addFigure(addFigure(chart[7], chart[12]), chart[1]));
    expect(r.resultFigure).toEqual(getFigurePattern(12));
    expect(r.sthanBali).toBe(true);
    // ...and a sum equal to House 7's figure (#7) is not Sthan Bali for this House 12 question.
    const r7 = calculateQuestion(12, "AGAM", chartWith({ 7: 7 }), { formulaHouses: [7, 12, 1] });
    expect(r7.resultFigure).toEqual(getFigurePattern(7));
    expect(r7.sthanBali).toBe(false);
  });
});

describe("witness grade follows the notes' wording (section 9.1)", () => {
  it("auspicious = rock-solid, inauspicious = shaky/average, moderate = average, own figure = rock-solid", () => {
    expect(calculateQuestion(13, "AGAM", chartWith({ 13: 1 })).witnessGrade).toBe("ROCK_SOLID");
    expect(calculateQuestion(13, "AGAM", chartWith({ 13: 3 })).witnessGrade).toBe("SHAKY_AVERAGE");
    expect(calculateQuestion(14, "AGAM", chartWith({ 14: 4 })).witnessGrade).toBe("AVERAGE");
    expect(calculateQuestion(15, "NIRGAM", chartWith({ 15: 15 })).witnessGrade).toBe("ROCK_SOLID"); // Ijtima, own house
    expect(calculateQuestion(13, "AGAM", chartWith({ 13: 13 })).witnessGrade).toBe("ROCK_SOLID"); // Naki, own house
  });
  it("only witness reads carry a grade", () => {
    expect(calculateQuestion(7, "AGAM", chartWith({})).witnessGrade).toBeNull();
    expect(calculateQuestion(13, "AGAM", chartWith({ 13: 1 }), { method: "ADD_H1" }).witnessGrade).toBeNull();
  });
});

describe("timing for witness reads", () => {
  it("is computed exactly when the grade is rock-solid (status YES)", async () => {
    const { runPrediction } = await import("@/lib/engines/predict");
    let rock = 0;
    for (let a = 1; a <= 16; a++) for (let b = 1; b <= 16; b += 5) {
      for (const h of [13, 14, 15, 16]) {
        const r = runPrediction({ draw: { figureIds: [a, b, 4, 9] }, questionHouse: h, questionType: "AGAM" });
        if (!r.witnessGrade) continue;
        expect(r.status === "YES").toBe(r.witnessGrade === "ROCK_SOLID");
        if (r.witnessGrade === "ROCK_SOLID") { rock++; expect(r.timing).not.toBeNull(); expect(r.quickDuration).not.toBeNull(); }
      }
    }
    expect(rock).toBeGreaterThan(0);
  });
});
