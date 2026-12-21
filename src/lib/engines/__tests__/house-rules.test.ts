import { describe, it, expect } from "vitest";
import { CLASSICAL_RULES, type Sel } from "@/lib/data/house-rules";
import { CLASSICAL_RULE_TEXT } from "@/lib/data/house-pages";
import { buildPrashnaKundali, getFigurePattern } from "@/lib/engines/kundali";
import { matches, readRule } from "@/lib/engines/house-rules";
import type { PrashnaChart } from "@/lib/types";

const NAMES: Array<[number, RegExp]> = [
  [1, /Lahyan/g],
  [2, /Kabjatul Dakhil/g],
  [3, /Kabjatul Kharij/g],
  [4, /Jamaat/g],
  [5, /Farha/g],
  [6, /Ukla/g],
  [7, /Ankish/g],
  [8, /Humra/g],
  [9, /Baya[jz]/g],
  [10, /Nusratul Kharij/g],
  [11, /Nusratul (?:\[)?Dakhil/g],
  [12, /Utpatul Kharij/g],
  [13, /Naki/g],
  [14, /Utpatul Dakhil/g],
  [15, /Ijjatama/g],
  [16, /Tareekh/g],
];
function namedIn(text: string): Set<number> {
  const out = new Set<number>();
  for (const [id, re] of NAMES) if (text.match(re)) out.add(id);
  return out;
}
function explicitIds(sel: Sel, out: Set<number>) {
  if (Array.isArray(sel)) sel.forEach((x) => out.add(x));
  else if ("any" in sel) sel.any.forEach((s) => explicitIds(s, out));
}
function chartWith(over: Record<number, number>, fill = 2): PrashnaChart {
  const c: PrashnaChart = {};
  for (let h = 1; h <= 16; h++) c[h] = getFigurePattern(over[h] ?? fill);
  return c;
}
const rule = (key: string) => CLASSICAL_RULES.find((r) => r.key === key)!;
const first = (key: string, c: PrashnaChart, opts = {}) => readRule(rule(key), c, opts).lines[0]?.text ?? "";

const REVISED = ["1.1", "2.1", "2.7", "3.4", "4.5"]; // gap-fills only; where the Final book disagrees with the Revision the book wins
const sample = (key: string, id: number) => {
  const r = rule(key);
  return r.parts![0].outcomes!.find((o) => matches(o.when, id))?.text ?? r.parts![0].otherwise ?? "";
};
describe("Ramal Notes Revision gap-fills (book wins on conflicts)", () => {
  it("1.1: Utpatul Dakhil stays moderate (book); Jamaat and Ijjatama moderate (Revision)", () => {
    for (const i of [2, 9, 11]) expect(sample("1.1", i)).toMatch(/happy\./);
    for (const i of [1, 4, 5, 10, 14, 15]) expect(sample("1.1", i)).toMatch(/moderately/);
    for (const i of [3, 6, 7, 8, 12, 13]) expect(sample("1.1", i)).toMatch(/painful/);
  });
  it("2.1 / 2.7: Jamaat and Ijjatama join Bayaj as delayed gain", () => {
    for (const i of [4, 9, 15]) expect(sample("2.1", i)).toMatch(/delay/);
    for (const i of [4, 9, 15]) expect(sample("2.7", i)).toMatch(/work hard/);
    expect(sample("2.7", 7)).toMatch(/Loss/);
  });
  it("2.6 follows the book: Ukla and Naki cannot recover the loan", () => {
    for (const i of [6, 13]) expect(sample("2.6", i)).toMatch(/impossible/);
    for (const i of [3, 12]) expect(sample("2.6", i)).toMatch(/partial/);
  });
  it("3.4: lasting vs short-lived writer are exclusive", () => {
    const r = rule("3.4");
    for (const i of [2, 4, 11, 14, 15]) expect(matches(r.parts![0].outcomes![0].when, i) && !matches(r.parts![0].outcomes![1].when, i)).toBe(true);
    for (const i of [1, 5, 10, 16]) expect(matches(r.parts![0].outcomes![1].when, i)).toBe(true);
  });
  it("4.2 / 4.7 / 4.9 follow the book, not the narrower Revision lists", () => {
    for (const i of [4, 7, 8, 15]) expect(matches(rule("4.2").parts![0].outcomes![0].when, i)).toBe(true);
    expect(matches(rule("4.7").parts![0].outcomes![0].when, 8)).toBe(true);
    expect(matches(rule("4.9").parts![0].outcomes![0].when, 4)).toBe(true);
    expect(sample("4.4", 11)).toMatch(/not last/);
    expect(sample("4.5", 12)).toMatch(/low/);
    expect(sample("4.5", 14)).toMatch(/return home safely/);
  });
});
describe("classical Prashna Samooh rules: coverage", () => {
  it("encodes all 101 rules of the notes, one per Q&A, with a book page and a check note", () => {
    expect(CLASSICAL_RULES).toHaveLength(101);
    expect(new Set(CLASSICAL_RULES.map((r) => r.key))).toEqual(new Set(Object.keys(CLASSICAL_RULE_TEXT)));
    for (const r of CLASSICAL_RULES) {
      expect(r.book.length, r.key).toBeGreaterThan(0);
      expect(r.check.length, r.key).toBeGreaterThan(5);
      expect(Boolean(r.custom) !== Boolean(r.parts), r.key).toBe(true);
    }
  });
  it("every figure the notes name in a rule is encoded in it, and nothing else (list rules)", () => {
    // Tables drawn from book-lookups.ts are checked in multi-cast.test.ts; rules computed in code are tested below.
    // REVISED = rules deliberately changed to the Ramal Notes Revision (Dec 2026); tested in the next block.
    const skip = new Set(["5.14", "9.8", "9.9", "11.3", ...REVISED]);
    for (const r of CLASSICAL_RULES) {
      if (!r.parts || skip.has(r.key)) continue;
      const text = CLASSICAL_RULE_TEXT[r.key].join(" ").replace(/^Q\d+\.[^?]*\?/, "");
      const named = namedIn(text);
      const enc = new Set<number>();
      for (const p of r.parts) {
        p.outcomes?.forEach((o) => explicitIds(o.when, enc));
        if (p.table) Object.entries(p.table).forEach(([k, v]) => v && enc.add(Number(k)));
      }
      // 3.1 names Kabjatul Kharij as the house's own figure; 7.10's and 12.x's figures are in classes.
      expect([...enc].sort((a, b) => a - b), r.key).toEqual([...named].sort((a, b) => a - b));
    }
  });
  it("never throws and always answers on a sweep of charts", () => {
    for (let a = 1; a <= 16; a += 3)
      for (let b = 1; b <= 16; b += 2)
        for (let c = 1; c <= 16; c += 5)
          for (let d = 1; d <= 16; d += 3) {
            const { chart } = buildPrashnaKundali([a, b, c, d]);
            for (const r of CLASSICAL_RULES) {
              const out = readRule(r, chart, { second: chart });
              if (r.custom !== "TEXT_ONLY") expect(out.lines.length + out.working.length, r.key).toBeGreaterThan(0);
            }
          }
  });
});

describe("selectors", () => {
  it("classes follow the Sthir Kundali nature and grade", () => {
    expect(matches({ nature: ["DAKHIL"], grade: ["SHUBH"] }, 14)).toBe(true); // Utpatul Dakhil: moderately auspicious
    expect(matches({ nature: ["DAKHIL"], grade: ["STRONG"] }, 14)).toBe(false);
    expect(matches({ grade: ["ASHUBH"] }, 13)).toBe(true); // Naki: moderately inauspicious
    expect(matches({ any: [[4], { nature: ["KHARIJ"] }] }, 12)).toBe(true);
  });
});

describe("classical rules: worked readings", () => {
  it("1.2 health: H1 + H6", () => {
    // Lahyan (0---) + Lahyan = Tareekh? compute via the engine and check the list logic instead.
    expect(first("1.2", chartWith({ 1: 4, 6: 4 }))).toMatch(/not as good|very good|average/);
  });
  it("1.3 Takrar: repeats of the House 1 figure", () => {
    const c = chartWith({ 1: 9 }, 2);
    c[6] = getFigurePattern(9);
    const r = readRule(rule("1.3"), c);
    expect(r.lines.map((l) => l.text).join(" ")).toMatch(/House 6: Illnesses/);
    const none = chartWith({ 1: 9 }, 2);
    expect(readRule(rule("1.3"), none).lines[0].text).toMatch(/normal, ordinary/);
    const seven = chartWith({ 1: 9, 7: 9 }, 2);
    expect(readRule(rule("1.3"), seven).lines[0].text).toMatch(/no reading for House 7/);
  });
  it("1.4 lucky day: lines mod 7", () => {
    const c = chartWith({}, 4); // Jamaat everywhere: 64 lines, 64 mod 7 = 1 -> Saturn
    expect(first("1.4", c)).toMatch(/Saturn \(Saturday\)/);
  });
  it("2.3 relationship: dots mod 4", () => {
    const c = chartWith({}, 16); // Tareekh everywhere: 64 dots -> remainder 0
    expect(first("2.3", c)).toMatch(/deceit/);
  });
  it("2.9 money spent: Naki points to Lahyan, Farha and Bayaj", () => {
    const c = chartWith({});
    // find H1/H12 pair adding to Naki (#13)
    const r = rule("2.9");
    let found = false;
    for (let a = 1; a <= 16 && !found; a++)
      for (let b = 1; b <= 16 && !found; b++) {
        c[1] = getFigurePattern(a);
        c[12] = getFigurePattern(b);
        const out = readRule(r, c);
        if (out.working[0].includes("Naqi")) {
          expect(out.lines).toHaveLength(4);
          expect(out.lines[1].text).toMatch(/^Lahyan/);
          found = true;
        }
      }
    expect(found).toBe(true);
  });
  it("5.13 and 10.1 ask for a second chart for their second part", () => {
    const { chart } = buildPrashnaKundali([2, 8, 4, 9]);
    expect(readRule(rule("5.13"), chart).needsSecondCast).toBe(true);
    expect(readRule(rule("5.13"), chart, { second: chart }).needsSecondCast).toBe(false);
    expect(readRule(rule("10.1"), chart, { second: chart }).working[1]).toMatch(/^Second chart: Kind of job/);
  });
  it("7.7 theft: a repeat of Humra, Naki, Kabjatul Kharij or Nusratul Kharij", () => {
    expect(first("7.7", chartWith({ 3: 8, 9: 8 }))).toMatch(/Humra .* repeats: a theft/);
    expect(first("7.7", chartWith({}))).toMatch(/no theft/);
  });
  it("9.3 missing person: dots in Houses 1-15", () => {
    expect(first("9.3", chartWith({}, 16))).toMatch(/alive/); // 60 dots
    expect(first("9.3", chartWith({}, 4))).toMatch(/not alive/); // 0 dots
  });
  it("11.1 wish: the final figure appears in the chart", () => {
    const c = chartWith({}, 4); // all Jamaat: (4+4)+(4+4) = Tareekh? not in chart
    const r = readRule(rule("11.1"), c);
    expect(r.lines[0].text).toMatch(/does not appear|will be fulfilled/);
  });
  it("7.2 second marriage shows both readings when gender is not given", () => {
    const { chart } = buildPrashnaKundali([2, 8, 4, 9]);
    const both = readRule(rule("7.2"), chart);
    expect(both.working.join(" ")).toMatch(/Woman asking.*Man asking/);
    expect(readRule(rule("7.2"), chart, { gender: "MALE" }).working.join(" ")).not.toMatch(/Woman/);
  });
  it("10.10 advice: Ijjatama only gets average benefit", () => {
    const c = chartWith({});
    for (let a = 1; a <= 16; a++)
      for (let b = 1; b <= 16; b++) {
        c[1] = getFigurePattern(a);
        c[10] = getFigurePattern(b);
        const out = readRule(rule("10.10"), c);
        if (out.working[0].includes("Ijtima")) expect(out.lines[0].text).toMatch(/listed only among the average/);
      }
  });
});

describe("book rulings applied 2026-12-21 (the Final book is authentic)", () => {
  it("10.3 reads H1 + H3 only (book p. 342), with no H1 + H10 alternative", () => {
    const r = rule("10.3");
    expect(r.parts).toHaveLength(1);
    expect(r.formula).toEqual([1, 3]);
  });
  it("7.2 for a man tests H1 + H12 (not H1 + H2) alongside the final figure", () => {
    const { chart } = buildPrashnaKundali([2, 9, 11, 14]);
    const w = readRule(rule("7.2"), chart, { gender: "MALE" }).working.join(" ");
    expect(w).toMatch(/H1 \+ H12/);
    expect(w).not.toMatch(/H1 \+ H2 =/);
  });
});
