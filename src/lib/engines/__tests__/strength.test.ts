import { describe, it, expect } from "vitest";
import { FIGURES } from "@/lib/data/figures";
import { AVDAH, AVDAH_RELATION, ELEMENT_RELATION, HOUSE_ELEMENT, HOUSE_ELEMENT_NOTES, aspectingHouse, avdahPosition } from "@/lib/data/strength-tables";
import { buildPrashnaKundali, getFigurePattern } from "@/lib/engines/kundali";
import { avdahPair, dhuank, elementStrength, strengthReport } from "@/lib/engines/strength";
import type { PrashnaChart } from "@/lib/types";

function chartWith(over: Record<number, number>, fill = 4): PrashnaChart {
  const c: PrashnaChart = {};
  for (let h = 1; h <= 16; h++) c[h] = getFigurePattern(over[h] ?? fill);
  return c;
}

describe("strength tables match the notes", () => {
  it("house elements are by trikona (Final book p. 316); the notes' 2.6 scheme is the element of each house's own figure", () => {
    for (const f of FIGURES) expect(HOUSE_ELEMENT_NOTES[f.id], `house ${f.id}`).toBe(f.element);
    expect([1, 5, 9, 13].map((h) => HOUSE_ELEMENT[h])).toEqual(["Fire", "Fire", "Fire", "Fire"]);
    expect([3, 7, 11, 15].map((h) => HOUSE_ELEMENT[h])).toEqual(["Water", "Water", "Water", "Water"]);
    expect([4, 8, 12, 16].map((h) => HOUSE_ELEMENT[h])).toEqual(["Earth", "Earth", "Earth", "Earth"]);
    expect([2, 6, 10, 14].map((h) => HOUSE_ELEMENT[h])).toEqual(["Air", "Air", "Air", "Air"]);
  });
  it("Avdah friend/enemy cells follow the Final book p. 279 where it differs from the notes", () => {
    expect(AVDAH_RELATION[7].friend).toBe("00-0");
    expect(AVDAH_RELATION[8].friend).toBe("--00");
    expect(AVDAH_RELATION[4].neutral).toBe("-00-");
  });
  it("figure elements are the notes' 2.6.1 groups", () => {
    const by = (e: string) => FIGURES.filter((f) => f.element === e).map((f) => f.id);
    expect(by("Fire")).toEqual([1, 3, 10, 12]);
    expect(by("Air")).toEqual([5, 8, 14, 15]);
    expect(by("Water")).toEqual([9, 11, 13, 16]);
    expect(by("Earth")).toEqual([2, 4, 6, 7]);
  });
  it("element relations are symmetric as the notes state (Fire-Air friends, Fire-Water and Earth-Air enemies)", () => {
    for (const [e, r] of Object.entries(ELEMENT_RELATION)) {
      expect(ELEMENT_RELATION[r.friend].friend).toBe(e);
      expect(ELEMENT_RELATION[r.enemy].enemy).toBe(e);
    }
  });
  it("the notes' 2.11 master table follows from 2.6: Lahyan friendly 5, 8, 14, 15; enemy 9, 11, 13, 16; neutral 2, 4, 6, 7", () => {
    const grade = (h: number) => elementStrength("Fire", HOUSE_ELEMENT_NOTES[h]).grade;
    expect([5, 8, 14, 15].map(grade)).toEqual(["Strong", "Strong", "Strong", "Strong"]);
    expect([9, 11, 13, 16].map(grade)).toEqual(["Weak", "Weak", "Weak", "Weak"]);
    expect([2, 4, 6, 7].map(grade)).toEqual(["Medium", "Medium", "Medium", "Medium"]);
  });
  it("Avdah positions follow the notes' 2.7.1 names", () => {
    const pos = (id: number) => avdahPosition(FIGURES.find((f) => f.id === id)!.pattern);
    expect(pos(1)).toBe(1); // Lahyan
    expect(pos(8)).toBe(2); // Humra
    expect(pos(10)).toBe(3); // Nusratul Kharij
    expect(pos(9)).toBe(4); // Bayaj
    expect(pos(16)).toBe(15); // Tareekh
    expect(pos(4)).toBe(16); // Jamaat
    expect(new Set(FIGURES.map((f) => avdahPosition(f.pattern))).size).toBe(16);
    expect(Object.keys(AVDAH)).toHaveLength(16);
    for (const r of Object.values(AVDAH_RELATION)) for (const p of [r.friend, r.enemy, r.neutral]) expect(p).toMatch(/^[0-]{4}$/);
  });
  it("Mukabil Drishti pairs 1-7, 2-8 ... 6-12 both ways", () => {
    for (let h = 1; h <= 12; h++) expect(aspectingHouse(aspectingHouse(h)!)).toBe(h);
    expect(aspectingHouse(2)).toBe(8);
    expect(aspectingHouse(13)).toBeNull();
  });
});

describe("strength report", () => {
  it("book p. 316 example: Lahyan (Fire) is strong in House 5 (a Fire house) and weak in House 3 (Water, its enemy)", () => {
    const strong = strengthReport(chartWith({ 5: 1 }), 5, getFigurePattern(1)).factors.find((f) => f.key === "element")!;
    expect(strong.effect).toBe("supports");
    const weak = strengthReport(chartWith({ 3: 1 }), 3, getFigurePattern(1)).factors.find((f) => f.key === "element")!;
    expect(weak.effect).toBe("weakens");
    // the notes' own-figure scheme makes House 3 Fire, so it would grade Lahyan strong there; the app says so
    expect(weak.lines.join(" ")).toMatch(/notes' other scheme .* House 3 Fire/);
  });
  it("the notes' 2.12.1 example: an inauspicious figure in House 8 afflicts House 2", () => {
    const r = strengthReport(chartWith({ 2: 9, 8: 12 }), 2, getFigurePattern(9));
    expect(r.factors.find((f) => f.key === "aspect")!.effect).toBe("weakens");
  });
  it("repetition, own houses, witness and pace are reported", () => {
    const { chart } = buildPrashnaKundali([2, 8, 4, 9]);
    const r = strengthReport(chart, 7, chart[7]);
    const keys = r.factors.map((f) => f.key);
    expect(keys).toEqual(expect.arrayContaining(["element", "aspect", "witness", "avdah-house", "avdah-result", "takrar", "sthan-bali", "dhuank", "avdah-pair"]));
    expect(r.supports + r.weakens).toBeLessThanOrEqual(r.factors.length);
  });
  it("Dhuank: all-dot Tareekh chart is balanced; Fire-row dots make it fast", () => {
    expect(dhuank(chartWith({}, 16)).text).toMatch(/balanced/);
    expect(dhuank(chartWith({}, 1)).text).toMatch(/fast/); // Lahyan 0--- : dot in the Fire row only
  });
  it("Avdah pair: Lahyan (position 1) with Humra (-0--) is a friend", () => {
    expect(avdahPair(chartWith({ 1: 1, 7: 8 })).effect).toBe("supports");
    expect(avdahPair(chartWith({ 1: 1, 7: 9 })).effect).toBe("weakens"); // --0- = Bayaj, the enemy of position 1
  });
  it("never throws on any chart", () => {
    for (let a = 1; a <= 16; a += 2)
      for (let b = 1; b <= 16; b += 3)
        for (let c = 1; c <= 16; c += 5)
          for (let d = 1; d <= 16; d += 4) {
            const { chart } = buildPrashnaKundali([a, b, c, d]);
            for (let h = 1; h <= 16; h++) expect(strengthReport(chart, h, chart[h]).factors.length).toBeGreaterThan(5);
          }
  });
});
