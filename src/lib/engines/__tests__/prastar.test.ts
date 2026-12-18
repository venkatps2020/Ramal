import { describe, it, expect } from "vitest";
import { PRASTARS } from "@/lib/data/prastar";
import { SANGRAHA_QUESTIONS } from "@/lib/data/sangraha-questions";
import { SANGRAHA_TOPIC_SETUP, WITHHELD_SANGRAHA_TOPICS } from "@/lib/data/sangraha-topic-map";
import { prastarByNumber, prastarForChart } from "@/lib/engines/prastar";
import { buildPrashnaKundali } from "@/lib/engines/kundali";
import { addFigure } from "@/lib/engines/figure";
import { getFigurePattern } from "@/lib/engines/kundali";

describe("Prastar data", () => {
  it("has 128 Prastars numbered 1-128 with 31 non-empty answers each", () => {
    expect(PRASTARS).toHaveLength(128);
    expect(PRASTARS.map((p) => p.number)).toEqual(Array.from({ length: 128 }, (_, i) => i + 1));
    for (const p of PRASTARS) {
      expect(p.answers).toHaveLength(31);
      for (const a of p.answers) expect(a.trim().length).toBeGreaterThan(3);
    }
  });
  it("has the 31 owner-confirmed questions in order", () => {
    expect(SANGRAHA_QUESTIONS.map((q) => q.no)).toEqual(Array.from({ length: 31 }, (_, i) => i + 1));
    expect(SANGRAHA_QUESTIONS[0].shortName).toBe("Silent Question");
    expect(SANGRAHA_QUESTIONS[12].shortName).toBe("Childbirth / Delivery");
  });
  it("satisfies Place 13 + Place 14 = Place 15 with an even-bindu Place 15 for every Prastar", () => {
    for (const p of PRASTARS) {
      const sum = addFigure(p.fig13.split("") as never, p.fig14.split("") as never).join("");
      expect(sum).toBe(p.fig15);
      expect(p.fig15.split("0").length - 1 === 0 || (p.fig15.split("0").length - 1) % 2 === 0).toBe(true);
    }
  });
  it("covers every sangraha topic in the topic map exactly once", () => {
    expect(SANGRAHA_TOPIC_SETUP.map((t) => t.topicNo)).toEqual(Array.from({ length: 31 }, (_, i) => i + 1));
    expect(WITHHELD_SANGRAHA_TOPICS).toEqual([13]);
  });
});

describe("Prastar lookup", () => {
  it("every one of the 65,536 draws lands on exactly one of the 128 Prastars, and all 128 are reachable", () => {
    const seen = new Set<number>();
    for (let a = 1; a <= 16; a++)
      for (let b = 1; b <= 16; b++)
        for (let c = 1; c <= 16; c++)
          for (let d = 1; d <= 16; d++) {
            const { chart } = buildPrashnaKundali([a, b, c, d]);
            const p = prastarForChart(chart);
            expect(p).not.toBeNull();
            seen.add(p!.number);
          }
    expect(seen.size).toBe(128);
  });

  it("draw 2,13,14,5 is Prastar 93 (the source workbook's own worked example)", () => {
    const { chart } = buildPrashnaKundali([2, 13, 14, 5]);
    expect(prastarForChart(chart)?.number).toBe(93);
    const p = prastarByNumber(93)!;
    expect(p.fig14).toBe("-000");
    expect(p.fig15).toBe("--00");
    expect(p.fig13).toBe("-0--");
  });

  it("Prastar 1 pairs Figure 14 = 00-0, Figure 15 = -0-0, Figure 13 = 0--- (as printed)", () => {
    const p = prastarByNumber(1)!;
    expect([p.fig14, p.fig15, p.fig13]).toEqual(["00-0", "-0-0", "0---"]);
    expect(p.answers[0]).toMatch(/wealth/i);
  });

  it("a chart built from any figure ids maps via figure patterns, not names", () => {
    const { chart } = buildPrashnaKundali([1, 1, 1, 1]);
    expect(chart[13]).toEqual(getFigurePattern(4)); // ---- (Jamaat)
  });
});
