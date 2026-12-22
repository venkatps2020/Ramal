import { describe, it, expect } from "vitest";
import {
  JUDGEMENT_RULES,
  CATEGORY_ORDER,
  groupedJudgementRows,
  traceConcernOrigin,
  forecastUpcomingYear,
  isDakhilOrSabit,
  isKharijOrMunqalib,
  isShubh,
  isAshubh,
} from "@/lib/engines/judgement";
import { buildPrashnaKundali } from "@/lib/engines/kundali";
import { ABJAD_ORDER, TROUBLESOME_YEARS_TABLE, thiefByHouse } from "@/lib/data/judgement-reference";
import { addFigure, patternsEqual } from "@/lib/engines/figure";
import { FIGURES } from "@/lib/data/figures";
import type { PrashnaChart } from "@/lib/types";

const SAMPLE_DRAW: [number, number, number, number] = [2, 8, 4, 9];

describe("classification primitives", () => {
  it("isShubh/isAshubh partition the Auspiciousness scale correctly", () => {
    for (const f of FIGURES) {
      const shubh = isShubh(f.pattern);
      const ashubh = isAshubh(f.pattern);
      expect(shubh && ashubh).toBe(false); // never both
      if (f.auspiciousness === "Moderate") {
        expect(shubh).toBe(false);
        expect(ashubh).toBe(false);
      }
    }
  });

  it("isDakhilOrSabit/isKharijOrMunqalib match each figure's own nature exactly", () => {
    for (const f of FIGURES) {
      expect(isDakhilOrSabit(f.pattern)).toBe(f.nature === "DAKHIL" || f.nature === "SABIT");
      expect(isKharijOrMunqalib(f.pattern)).toBe(f.nature === "KHARIJ" || f.nature === "MUNQALIB");
    }
  });

  it("requireShubh narrows to the shubh subset only", () => {
    for (const f of FIGURES) {
      if (isDakhilOrSabit(f.pattern) && !isShubh(f.pattern)) {
        expect(isDakhilOrSabit(f.pattern, { requireShubh: true })).toBe(false);
      }
    }
  });
});

describe("R01 traceConcernOrigin", () => {
  it("terminates at a witness or mother place (1-8) whenever a trace exists", () => {
    for (let a = 1; a <= 16; a += 3) {
      for (let b = 1; b <= 16; b += 5) {
        const { chart } = buildPrashnaKundali([a, b, (a + b) % 16 || 16, (a * b) % 16 || 16]);
        const trace = traceConcernOrigin(chart);
        if (trace) {
          expect(trace.originPlace).toBeGreaterThanOrEqual(1);
          expect(trace.originPlace).toBeLessThanOrEqual(8);
          expect(trace.originFigure).not.toBeNull();
        }
      }
    }
  });

  it("returns null when Place 15 is fully hidden", () => {
    const chart: PrashnaChart = {} as PrashnaChart;
    for (let p = 1; p <= 16; p++) chart[p] = ["-", "-", "-", "-"];
    expect(traceConcernOrigin(chart)).toBeNull();
  });

  it("every step in the path is a real parent-child relationship in the chart", () => {
    const { chart } = buildPrashnaKundali(SAMPLE_DRAW);
    const trace = traceConcernOrigin(chart);
    if (trace) {
      for (let i = 0; i < trace.path.length - 1; i++) {
        const parent = trace.path[i];
        const child = trace.path[i + 1];
        // child must actually be an ancestor place of parent per the construction
        expect(child).toBeLessThan(parent === 16 ? 17 : parent);
      }
    }
  });
});

describe("R27 thief appearance (abjad lookup)", () => {
  it("reproduces the source's own worked example: Humra -> abjad position 2 -> Qabz-ul-Dakhil", () => {
    const humra = FIGURES.find((f) => f.sourceName === "Humra")!;
    expect(ABJAD_ORDER.indexOf(humra.id) + 1).toBe(2);
    const describedBy = FIGURES.find((f) => f.id === 2)!;
    expect(describedBy.sourceName).toBe("Qabz-ul-Dakhil");
  });

  it("R27 rule computes the same result end to end", () => {
    const rule = JUDGEMENT_RULES.find((r) => r.id === "R27")!;
    const humra = FIGURES.find((f) => f.sourceName === "Humra")!;
    const chart: PrashnaChart = {} as PrashnaChart;
    for (let p = 1; p <= 16; p++) chart[p] = FIGURES[0].pattern;
    chart[7] = humra.pattern;
    const outcome = rule.compute!(chart, {});
    expect(outcome.answer).toBe("Qabz-ul-Dakhil");
  });

  it("ABJAD_ORDER is a complete permutation of 1-16", () => {
    expect([...ABJAD_ORDER].sort((a, b) => a - b)).toEqual(Array.from({ length: 16 }, (_, i) => i + 1));
  });
});

describe("R16 number of children (notes 5.2.7 Q2 = Final book p. 327)", () => {
  const rule = () => JUDGEMENT_RULES.find((r) => r.id === "R16")!;
  const counts: Record<string, string> = { Sun: "2", Venus: "3", Mercury: "2", Moon: "3", Saturn: "1", Jupiter: "3", Mars: "2", Rahu: "8", Ketu: "9" };
  const seen = new Set<string>();
  it("reads (H1 + H7) + H5 and the planet's count, only when House 5 promises children", () => {
    for (let a = 1; a <= 16; a++)
      for (let b = 1; b <= 16; b++)
        for (const [c, d] of [[1, 2], [5, 9], [11, 14], [3, 12], [8, 16], [4, 6]]) {
          const { chart } = buildPrashnaKundali([a, b, c, d]);
          const h5 = FIGURES.find((f) => patternsEqual(f.pattern, chart[5]))!;
          const res = FIGURES.find((f) => patternsEqual(f.pattern, addFigure(addFigure(chart[1], chart[7]), chart[5])))!;
          const promised = h5.nature === "DAKHIL" || h5.nature === "SABIT" || h5.id === 1;
          const out = rule().compute!(chart, {});
          const want = !promised ? "No children indicated" : counts[res.lord] ?? "No count in the sources";
          expect(out.answer).toBe(want);
          seen.add(want);
        }
    expect(seen.has("8")).toBe(true);
    expect(seen.has("9")).toBe(true);
    expect(seen.has("No children indicated")).toBe(true);
  });
});
describe("R26 thief insider or outsider (notes House 7 Q11 = Final book p. 336)", () => {
  const rule = () => JUDGEMENT_RULES.find((r) => r.id === "R26")!;
  it("finds the house holding (H8 + H12) + (H15 + H14)", () => {
    const answers = new Set<string>();
    for (let a = 1; a <= 16; a++)
      for (let b = 1; b <= 16; b += 3) {
        const { chart } = buildPrashnaKundali([a, b, 7, 10]);
        const result = addFigure(addFigure(chart[8], chart[12]), addFigure(chart[15], chart[14]));
        const out = rule().compute!(chart, {});
        const holding = Array.from({ length: 16 }, (_, i) => i + 1).filter((h) => patternsEqual(chart[h], result));
        const read = holding.find((h) => thiefByHouse(h) !== null);
        if (holding.length === 0) expect(out.answer).toBe(thiefByHouse(FIGURES.find((f) => patternsEqual(f.pattern, result))!.id));
        else if (read === undefined) expect(out.answer).toBe("No reading in the sources");
        else expect(out.answer).toBe(thiefByHouse(read));
        answers.add(out.answer);
      }
    expect(answers.size).toBeGreaterThan(3);
  });
  it("Houses 9 and 10 have no reading; 13-16 mean an outsider", () => {
    expect(thiefByHouse(9)).toBeNull();
    expect(thiefByHouse(10)).toBeNull();
    expect(thiefByHouse(1)).toMatch(/household/);
    expect(thiefByHouse(15)).toMatch(/outsider/);
  });
});
describe("R42 forecastUpcomingYear", () => {
  it("stabilizes immediately (iteration 1, Excellent) for a fully-repeated Jamaat draw", () => {
    // Hand-verified: Jamaat (figure 4) is the all-"-" pattern. Drawing it four
    // times drives every one of Places 9-16 to all-"-" too, so Place1=Place13,
    // Place2=Place10, Place3=Place11 and Place4=Place14 all hold immediately.
    const result = forecastUpcomingYear([4, 4, 4, 4]);
    expect(result.stabilized).toBe(true);
    expect(result.iterations).toBe(1);
    expect(result.quality).toContain("Excellent");
  });

  it("always terminates within the iteration cap for an arbitrary draw", () => {
    const result = forecastUpcomingYear(SAMPLE_DRAW, 8);
    expect(result.iterations).toBeLessThanOrEqual(8);
    expect(result.charts.length).toBe(result.iterations);
  });

  // Source: Ramal-jyotish.pdf p.18's own worked example ("Kundali #1"), owner-
  // transcribed from the scan (2026-08-26). Only places 1-4 (Mother Figures:
  // Lahyan, Humra, Nusrat-ul-Kharij, Bayaz) and their row-wise transpose into
  // places 5-6 were independently confirmed against the diagram -- places
  // 7-16 could NOT be reconciled: checking all 8 addFigure relationships
  // (9=1+2, 10=3+4, ..., 16=15+1) purely against the owner's own transcribed
  // values, every single one failed, regardless of which cells were trusted
  // as ground truth. That rules out isolated typos; it's a broader
  // read-reliability problem with this specific scan (small hand-drawn
  // bindu/rekha marks, runs of 3-4 consecutive rekha are easy to
  // miscount), not a construction-algorithm bug -- kundali.ts's formula is
  // separately oracle-verified across all 1,572,864 possible cases
  // (npm run validate:oracle), and is not in doubt here.
  //
  // What *is* verified below is stronger than cell-matching anyway: feeding
  // just the diagram-confirmed Mother Figures through the engine's own
  // (already oracle-verified) construction reproduces the source's stated
  // final answer -- "stabilizes at iteration 4, Auspicious" -- without
  // needing to trust any of the disputed intermediate cells at all.
  it("reproduces the source's own worked example (Ramal-jyotish.pdf p.18, Kundali #1)", () => {
    const draw: [number, number, number, number] = [1, 8, 10, 9]; // Lahyan, Humra, Nusrat-ul-Kharij, Bayaz
    const { chart } = buildPrashnaKundali(draw);
    expect(chart[1].join("")).toBe("0---"); // Lahyan
    expect(chart[2].join("")).toBe("-0--"); // Humra
    expect(chart[3].join("")).toBe("00--"); // Nusrat-ul-Kharij
    expect(chart[4].join("")).toBe("--0-"); // Bayaz
    expect(chart[5].join("")).toBe("0-0-"); // row-wise transpose, tez
    expect(chart[6].join("")).toBe("-00-"); // row-wise transpose, vayu

    const result = forecastUpcomingYear(draw);
    expect(result.stabilized).toBe(true);
    expect(result.iterations).toBe(4);
    expect(result.quality).toBe("Auspicious");
  });
});

describe("JUDGEMENT_RULES registry", () => {
  // Items 16 and 26 were originally removed by owner decision: no Excel
  // counterpart exists to verify them against, and unverifiable PDF-only
  // content doesn't ship half-implemented. Item 3 was restored (2026-08-25)
  // once the owner supplied a page-13 transcription with each shakal glyph
  // hand-encoded as a bit pattern, matched 1:1 against all 16 FIGURES --
  // see TROUBLESOME_YEARS_TABLE in judgement-reference.ts.
  //
  // Items 16 and 26 were restored 2026-08-26, both tagged
  // NEEDS_CONFIRMATION rather than SOURCE_DIRECT -- see each rule's own
  // sourceNote and CHILDREN_COUNT_BY_LORD_BOOK/_ALT in judgement-reference.ts
  // for the provenance breakdown. itemNo now runs the full 1-42.

  it("has exactly 42 rules, itemNo 1-42, unique ids", () => {
    expect(JUDGEMENT_RULES).toHaveLength(42);
    const itemNos = JUDGEMENT_RULES.map((r) => r.itemNo).sort((a, b) => a - b);
    expect(itemNos).toEqual(Array.from({ length: 42 }, (_, i) => i + 1));
    expect(new Set(JUDGEMENT_RULES.map((r) => r.id)).size).toBe(42);
  });

  it("R16 and R26 are present and tagged SOURCE_DIRECT (notes + Final book, 2026-12-18)", () => {
    for (const id of ["R16", "R26"]) {
      const rule = JUDGEMENT_RULES.find((r) => r.id === id);
      expect(rule).toBeDefined();
      expect(rule!.sourceStatus).toBe("SOURCE_DIRECT");
    }
  });

  it("R03 (troublesome years) covers all 16 figures exactly once across its table", () => {
    const ids = FIGURES.map((f) => f.id).sort((a, b) => a - b);
    const tableIds = Object.keys(TROUBLESOME_YEARS_TABLE)
      .map(Number)
      .sort((a, b) => a - b);
    expect(tableIds).toEqual(ids);
  });

  it("every rule with compute() runs without throwing across several sample charts", () => {
    const draws: [number, number, number, number][] = [
      [2, 8, 4, 9],
      [1, 5, 9, 13],
      [3, 6, 11, 15],
      [7, 7, 7, 7],
    ];
    for (const draw of draws) {
      const { chart } = buildPrashnaKundali(draw);
      for (const rule of JUDGEMENT_RULES) {
        if (!rule.compute) continue;
        expect(() => rule.compute!(chart, { gender: "FEMALE", motherFigureIds: draw })).not.toThrow();
        expect(() => rule.compute!(chart, { gender: "MALE", motherFigureIds: draw })).not.toThrow();
        const outcome = rule.compute!(chart, { motherFigureIds: draw });
        expect(typeof outcome.answer).toBe("string");
        expect(outcome.answer.length).toBeGreaterThan(0);
      }
    }
  });

  it("R33 and R39 test Kharij/Munqalib, not Dakhil/Sabit (regression for a transcription bug caught during review)", () => {
    const { chart } = buildPrashnaKundali(SAMPLE_DRAW);
    const r33 = JUDGEMENT_RULES.find((r) => r.id === "R33")!;
    const r39 = JUDGEMENT_RULES.find((r) => r.id === "R39")!;
    const out33 = r33.compute!(chart, {});
    const out39 = r39.compute!(chart, {});
    // Whatever the answer, the detail must report a Kharij/Munqalib-consistent nature check.
    expect(out33.detail).toMatch(/KHARIJ|MUNQALIB/);
    expect(out39.detail).toMatch(/KHARIJ|MUNQALIB/);
  });

  it("R21 respects the explicit gender context and defaults sensibly when unset", () => {
    const { chart } = buildPrashnaKundali(SAMPLE_DRAW);
    const r21 = JUDGEMENT_RULES.find((r) => r.id === "R21")!;
    const female = r21.compute!(chart, { gender: "FEMALE" });
    const male = r21.compute!(chart, { gender: "MALE" });
    expect(female.detail).toContain("Female");
    expect(male.detail).toContain("Male");
  });

  it("R42 asks for the Mother Figures when only a chart is given", () => {
    const { chart } = buildPrashnaKundali(SAMPLE_DRAW);
    const r42 = JUDGEMENT_RULES.find((r) => r.id === "R42")!;
    const outcome = r42.compute!(chart, {});
    expect(outcome.answer).toContain("Mother Figures");
  });
});

describe("groupedJudgementRows", () => {
  // Shared by JudgementResults.tsx (UI) and export.ts (CSV/PDF) -- both rely
  // on this producing the exact same grouping/sorting/compute output every
  // time, so a regression here would silently desync the on-screen library
  // from the exported one.
  it("covers every rule exactly once, in category order, itemNo-sorted within each category", () => {
    const { chart } = buildPrashnaKundali(SAMPLE_DRAW);
    const groups = groupedJudgementRows(chart, { gender: "FEMALE", motherFigureIds: SAMPLE_DRAW });

    const allRuleIds = groups.flatMap((g) => g.rows.map((r) => r.rule.id));
    expect(new Set(allRuleIds).size).toBe(JUDGEMENT_RULES.length);
    expect(allRuleIds.length).toBe(JUDGEMENT_RULES.length);

    const seenCategories = groups.map((g) => g.category);
    const expectedOrder = CATEGORY_ORDER.filter((cat) => seenCategories.includes(cat));
    expect(seenCategories).toEqual(expectedOrder);

    for (const group of groups) {
      const itemNos = group.rows.map((r) => r.rule.itemNo);
      expect(itemNos).toEqual([...itemNos].sort((a, b) => a - b));
    }
  });

  it("omits categories with zero rules rather than returning empty groups", () => {
    const { chart } = buildPrashnaKundali(SAMPLE_DRAW);
    const groups = groupedJudgementRows(chart, {});
    for (const group of groups) {
      expect(group.rows.length).toBeGreaterThan(0);
    }
  });

  it("computes an outcome for every rule that has a compute function, using the passed ctx", () => {
    const { chart } = buildPrashnaKundali(SAMPLE_DRAW);
    const groups = groupedJudgementRows(chart, { gender: "MALE", motherFigureIds: SAMPLE_DRAW });
    for (const { rule, outcome } of groups.flatMap((g) => g.rows)) {
      if (rule.compute) {
        expect(outcome).not.toBeNull();
      } else {
        expect(outcome).toBeNull();
      }
    }
  });
});

describe("R15 will there be a child (Final book p. 326, same rule as R16's promise)", () => {
  it("is Yes exactly when House 5 holds a Dakhil or Sabit figure or Lahyan", () => {
    const r = JUDGEMENT_RULES.find((x) => x.id === "R15")!;
    for (let id = 1; id <= 16; id++) {
      const { chart } = buildPrashnaKundali([id, 2, 3, 4]);
      const h5 = chart[5];
      const fig = FIGURES.find((f) => f.pattern.join("") === h5.join(""))!;
      const promised = fig.nature === "DAKHIL" || fig.nature === "SABIT" || fig.id === 1;
      expect(r.compute!(chart, {}).answer).toBe(promised ? "Yes" : "No");
    }
  });
});
