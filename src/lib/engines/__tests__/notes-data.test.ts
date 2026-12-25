import { describe, it, expect } from "vitest";
import { NOTES_QUESTIONS } from "@/lib/data/notes-questions";
import { NOTES_SCENARIOS } from "@/lib/data/notes-scenarios";
import { NOTES_RELATIONSHIPS } from "@/lib/data/notes-relationships";
import { FIGURES } from "@/lib/data/figures";
import { calculateQuestion, formulaFor } from "@/lib/engines/prediction";
import { buildPrashnaKundali } from "@/lib/engines/kundali";
import { addFigure } from "@/lib/engines/figure";

describe("notes question bank (Ch 5-9)", () => {
  it("has 50 questions for each of the 16 houses", () => {
    expect(NOTES_QUESTIONS).toHaveLength(800);
    for (let h = 1; h <= 16; h++) {
      const qs = NOTES_QUESTIONS.filter((q) => q.house === h);
      expect(qs.map((q) => q.no)).toEqual(Array.from({ length: 50 }, (_, i) => i + 1));
      for (const q of qs) {
        expect(q.question.length).toBeGreaterThan(10);
        expect(q.rule.length).toBeGreaterThan(2);
      }
    }
  });
  it("reads House 5 and the witness houses directly (never +1), except inclusive-chaining questions", () => {
    for (const q of NOTES_QUESTIONS.filter((x) => (x.house === 5 || x.house >= 13) && !/chaining/i.test(x.rule))) {
      expect(q.method).toBe("DIRECT");
    }
    for (const q of NOTES_QUESTIONS.filter((x) => /chaining/i.test(x.rule))) expect(q.method).toBe("ADD_H1");
  });
  it("flags Nirgam only where the rule cell says so", () => {
    const nirgam = NOTES_QUESTIONS.filter((q) => q.type === "NIRGAM");
    expect(nirgam.length).toBeGreaterThan(50);
    for (const q of nirgam) expect(q.rule).toMatch(/nirgam|dot =/i);
  });
});

describe("notes scenarios (section 3.4) and relationships (section 3.3)", () => {
  it("has 102 scenarios and 124 relationship derivations", () => {
    expect(NOTES_SCENARIOS).toHaveLength(102);
    expect(NOTES_RELATIONSHIPS.map((r) => r.no)).toEqual(Array.from({ length: 124 }, (_, i) => i + 1));
  });
  it("every parsed scenario formula starts at (or contains) a valid house 1-16", () => {
    for (const s of NOTES_SCENARIOS) {
      if (!s.formula) continue;
      for (const h of s.formula.houses) {
        expect(h).toBeGreaterThanOrEqual(1);
        expect(h).toBeLessThanOrEqual(16);
      }
    }
  });
  it("every relationship targets a house 1-16", () => {
    for (const r of NOTES_RELATIONSHIPS) {
      expect(r.targetHouse).toBeGreaterThanOrEqual(1);
      expect(r.targetHouse).toBeLessThanOrEqual(16);
    }
  });
});

describe("question formulas", () => {
  it("defaults: +H1 for 1-4 and 6-12, Direct for 5 and 13-16", () => {
    for (const h of [1, 2, 3, 4, 6, 7, 8, 9, 10, 11, 12]) expect(formulaFor(h)).toEqual([h, 1]);
    for (const h of [5, 13, 14, 15, 16]) expect(formulaFor(h)).toEqual([h]);
  });
  it("House 5 stays direct even when +H1 is requested", () => {
    expect(formulaFor(5, "ADD_H1")).toEqual([5]);
  });
  it("Direct overrides +H1 for the houses the notes give a Direct technique", () => {
    for (const h of [3, 4, 6, 7, 8, 12]) expect(formulaFor(h, "DIRECT")).toEqual([h]);
  });
  it("a multi-house scenario formula is added tier by tier (e.g. H7 + H12 + H1)", () => {
    const { chart } = buildPrashnaKundali([2, 8, 4, 9]);
    const r = calculateQuestion(12, "AGAM", chart, { formulaHouses: [7, 12, 1] });
    expect(r.formulaHouses).toEqual([7, 12, 1]);
    expect(r.resultFigure).toEqual(addFigure(addFigure(chart[7], chart[12]), chart[1]));
  });
  it("Sthan Bali on a witness house compares against that house's own Sthir figure", () => {
    const { chart } = buildPrashnaKundali([2, 8, 4, 9]);
    for (const h of [13, 14, 15, 16]) {
      const r = calculateQuestion(h, "AGAM", chart);
      const native = FIGURES.find((f) => f.id === h)!.pattern;
      expect(r.sthanBali).toBe(r.resultFigure.join("") === native.join(""));
    }
  });
});

describe("notes-audited figure data", () => {
  it("Tariq (#16) is Water in the Sthir Kundali, so every element has four figures", () => {
    expect(FIGURES.find((f) => f.id === 16)!.element).toBe("Water");
    const count = (el: string) => FIGURES.filter((f) => f.element === el).length;
    expect([count("Fire"), count("Air"), count("Water"), count("Earth")]).toEqual([4, 4, 4, 4]);
  });
  it("every figure's polarity family follows its first and last symbol (notes 2.2)", () => {
    const fam = (p: string[]) => ({ "-0": "DAKHIL", "--": "SABIT", "00": "MUNQALIB", "0-": "KHARIJ" })[p[0] + p[3]];
    for (const f of FIGURES) expect(fam(f.pattern)).toBe(f.nature);
  });
});

import { EXTRA_QUESTIONS } from "@/lib/data/extra-questions";
import { ALL_QUESTIONS } from "@/lib/data/all-questions";
import { DUPLICATE_OF } from "@/lib/data/duplicate-questions";
describe("Extra (added) questions", () => {
  it("are numbered from 51, unique per house, and flagged as extra", () => {
    const seen = new Set<string>();
    for (const q of EXTRA_QUESTIONS) {
      expect(q.no).toBeGreaterThan(50);
      expect(q.extra).toBe(true);
      expect(q.house).toBeGreaterThanOrEqual(1);
      expect(q.house).toBeLessThanOrEqual(12);
      const k = `${q.house}.${q.no}`;
      expect(seen.has(k)).toBe(false);
      seen.add(k);
    }
    for (let h = 2; h <= 12; h++) expect(EXTRA_QUESTIONS.some((q) => q.house === h), `house ${h}`).toBe(true);
    expect(ALL_QUESTIONS.length).toBe(800 + EXTRA_QUESTIONS.length - Object.keys(DUPLICATE_OF).length);
  });
  it("removed duplicates point at a kept question in the same house", () => {
    const keys = new Set(NOTES_QUESTIONS.map((q) => `${q.house}.${q.no}`));
    const kept = new Set(ALL_QUESTIONS.map((q) => `${q.house}.${q.no}`));
    for (const [dup, k2] of Object.entries(DUPLICATE_OF)) {
      expect(keys.has(dup), dup).toBe(true);
      expect(kept.has(k2), k2).toBe(true);expect(kept.has(dup), dup).toBe(false);
      
      // Owner ruling 2026-12-25: the witness-house copies of the consultant count are kept as 11.5 only.
      if (dup !== "13.31" && dup !== "16.31") expect(dup.split(".")[0]).toBe(k2.split(".")[0]);
    }
  });
});

import { displayNo } from "@/lib/data/all-questions";
describe("on-screen question numbers", () => {
  it("run 1, 2, 3... with no gaps in every house", () => {
    for (let h = 1; h <= 16; h++) {
      const shown = ALL_QUESTIONS.filter((q) => q.house === h).map(displayNo);
      expect(shown, `house ${h}`).toEqual(shown.map((_, i) => i + 1));
    }
  });
});
