import { describe, it, expect } from "vitest";
import { NOTES_SCENARIOS } from "@/lib/data/notes-scenarios";
import { buildPrashnaKundali, getFigurePattern } from "@/lib/engines/kundali";
import { runScenario, scenarioSetup } from "@/lib/engines/scenario";
import { SCENARIO_FRAMING } from "@/lib/data/scenario-framing";
import type { PrashnaChart } from "@/lib/types";

const idx = (re: RegExp) => NOTES_SCENARIOS.findIndex((s) => re.test(s.scenario));
function chartWith(over: Record<number, number>): PrashnaChart {
  const c: PrashnaChart = {};
  for (let h = 1; h <= 16; h++) c[h] = getFigurePattern(over[h] ?? 4);
  return c;
}

describe("scenario engine (notes section 3.4)", () => {
  it("sets up and runs all 102 scenarios on a sweep of draws", () => {
    for (let a = 1; a <= 16; a += 3)
      for (let b = 1; b <= 16; b += 4)
        for (let c = 1; c <= 16; c += 5)
          for (let d = 1; d <= 16; d += 2) {
            const { chart } = buildPrashnaKundali([a, b, c, d]);
            for (let i = 0; i < NOTES_SCENARIOS.length; i++) {
              const r = runScenario(i, chart);
              expect(r.setup.formula.length).toBeGreaterThan(0);
              for (const h of r.setup.formula) expect(h >= 1 && h <= 16).toBe(true);
              expect(["YES", "NO"]).toContain(r.primary.status);
              expect(r.witnesses.length, NOTES_SCENARIOS[i].scenario).toBeGreaterThan(0);
            }
          }
  });

  it("no scenario is left without a formula (the 5-step, dream, 1st-card and tuple rules included)", () => {
    for (let i = 0; i < NOTES_SCENARIOS.length; i++) expect(scenarioSetup(i).formula.length).toBeGreaterThan(0);
  });

  it("incoming is Agam, outgoing is Nirgam (owner rule; notes 2.2.2 and the question bank)", () => {
    const t = (re: RegExp) => scenarioSetup(idx(re)).type;
    // incoming
    expect(t(/Getting a job abroad \(Querent\)/)).toBe("AGAM");
    expect(t(/Child custody/)).toBe("AGAM");
    expect(t(/Buying a house or property abroad/)).toBe("AGAM");
    expect(t(/Marrying a foreign national/)).toBe("AGAM");
    expect(t(/Divorce decree/)).toBe("AGAM");
    expect(t(/Recovery of money/)).toBe("AGAM");
    expect(t(/Missing\/runaway person/)).toBe("AGAM");
    // outgoing
    expect(t(/Disease cure/)).toBe("NIRGAM");
    expect(t(/General prisoner release/)).toBe("NIRGAM");
    expect(t(/Foreign travel, visa/)).toBe("NIRGAM");
    expect(t(/Child overcoming addiction/)).toBe("NIRGAM");
    expect(t(/Sacred pilgrimage/)).toBe("NIRGAM");
    expect(t(/Short-distance travel/)).toBe("NIRGAM");
    expect(t(/Quitting addictions/)).toBe("NIRGAM");
  });

  it("every framing entry names a real scenario", () => {
    const names = new Set(NOTES_SCENARIOS.map((s) => s.scenario));
    for (const k of Object.keys(SCENARIO_FRAMING)) expect(names.has(k), k).toBe(true);
  });

  it("two-direction scenarios also show the opposite reading", () => {
    const r = runScenario(idx(/Getting a job abroad \(Querent\)/), chartWith({}));
    expect(r.setup.type).toBe("AGAM");
    expect(r.sections.some((s) => /Other direction: Nirgam/.test(s.title))).toBe(true);
    const one = runScenario(idx(/Disease cure/), chartWith({}));
    expect(one.sections.some((s) => /Other direction/.test(s.title))).toBe(false);
  });

  it("multi-house formulas come straight from the rule", () => {
    expect(scenarioSetup(idx(/Husband's release from jail/)).formula).toEqual([7, 12, 1]);
    expect(scenarioSetup(idx(/Younger brother getting a job abroad \(Alt/)).formula).toEqual([12, 13, 10, 1]);
    expect(scenarioSetup(idx(/Newborn baby future wealth/)).formula).toEqual([5, 8, 15]);
  });

  it("dream: fixed Card #3 + H1, then + the drawn H3", () => {
    // Card #3 is 0-0-. H1 = #3 too, so Step 1 = ---- (same + same). H3 = #16 (0000): ---- + 0000 = 0000 (#16, Munqalib).
    const r = runScenario(idx(/Dream interpretation/), chartWith({ 1: 3, 3: 16 }));
    const dream = r.sections.find((s) => /Dream/.test(s.title))!;
    expect(dream.lines[0]).toMatch(/= .*Jamaat/);
    expect(dream.headline).toMatch(/Only a part of the dream will come true/);
  });

  it("1st-card romance reads House 1 alone", () => {
    const r = runScenario(idx(/Romantic feelings/), chartWith({ 1: 2 }));
    expect(r.sections[0].headline).toMatch(/Wonderful/);
    expect(runScenario(idx(/Romantic feelings/), chartWith({ 1: 6 })).sections[0].headline).toMatch(/Rejected/);
  });

  it("investment scenarios run the 5-step check", () => {
    const r = runScenario(idx(/Investment & deposit safety/), chartWith({ 9: 9, 2: 1, 1: 1, 4: 9 }));
    expect(r.sections.some((s) => /FULL PROFIT/.test(s.headline))).toBe(true);
  });

  it("alternative readings named in the rule are added", () => {
    const direct = runScenario(idx(/Brain, head, face/), chartWith({}));
    expect(direct.sections.some((s) => /Direct read of House 1/.test(s.title))).toBe(true);
    const loc = runScenario(idx(/Buying\/selling vehicle/), chartWith({ 4: 2 }));
    expect(loc.sections.some((s) => /item is still inside/.test(s.headline))).toBe(true);
    const dir = runScenario(idx(/Missing\/runaway person/), chartWith({ 4: 1 }));
    expect(dir.sections.some((s) => /East/.test(s.headline))).toBe(true);
    const gender = runScenario(idx(/Theft confirmation/), chartWith({ 7: 2 }));
    expect(gender.sections.some((s) => /Female/.test(s.headline))).toBe(true);
    const cmp = runScenario(idx(/Vastu suitability/), chartWith({}));
    expect(cmp.sections.some((s) => /Relocation|Compare/.test(s.title))).toBe(true);
    const income = runScenario(idx(/Financial gains, income legitimacy/), chartWith({}));
    expect(income.sections.length).toBeGreaterThanOrEqual(3);
  });

  it("witness houses are parsed from the witness column and judged", () => {
    const r = runScenario(idx(/Final phase of life/), chartWith({ 13: 1, 16: 3 }));
    expect(r.witnesses.map((w) => w.house)).toEqual([13, 16]);
    expect(r.witnesses[0].quality).toBe("Shubh");
    expect(r.witnesses[1].quality).toBe("Ashubh");
  });

  it("special-procedure scenarios return their own sections", () => {
    const { chart } = buildPrashnaKundali([2, 13, 14, 5]);
    expect(runScenario(idx(/31-Question instant booklet/), chart).sections[0].headline).toMatch(/House 14 Shakal/);
    expect(runScenario(idx(/Total lifespan/), chart).sections.some((s) => /Life expectancy/.test(s.headline))).toBe(true);
    expect(runScenario(idx(/Full Dharma Trikona/), chart).sections.some((s) => /H1 \+ H5 \+ H9 \+ H13/.test(s.title))).toBe(true);
    expect(runScenario(idx(/Child custody/), chart).sections.length).toBeGreaterThan(0);
  });
});
