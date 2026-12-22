import { describe, it, expect } from "vitest";
import { NOTES_QUESTIONS } from "@/lib/data/notes-questions";
import { DAILY, DEITY, LUCKY_COLOUR, YEAR_AVERAGE, YEAR_GOOD } from "@/lib/data/book-lookups";
import { buildPrashnaKundali, getFigurePattern } from "@/lib/engines/kundali";
import { addFigure } from "@/lib/engines/figure";
import { patternToFigureId, type FourIds } from "@/lib/engines/casting";
import { calculateQuestion } from "@/lib/engines/prediction";
import { bracketSession, compareOptions, dobSession, unreadableReason } from "@/lib/engines/multi-cast";
import { runProcedure } from "@/lib/engines/procedures";
import type { PrashnaChart } from "@/lib/types";

const q = (house: number, no: number) => NOTES_QUESTIONS.find((x) => x.house === house && x.no === no)!;
function chartWith(over: Record<number, number>): PrashnaChart {
  const c: PrashnaChart = {};
  for (let h = 1; h <= 16; h++) c[h] = getFigurePattern(over[h] ?? 2);
  return c;
}
/** Every readable draw, with its chart. */
const DRAWS: Array<{ ids: FourIds; chart: PrashnaChart }> = [];
for (let a = 1; a <= 16; a++)
  for (let b = 1; b <= 16; b++)
    for (let c = 1; c <= 16; c++)
      for (let d = 1; d <= 16; d++) {
        const ids: FourIds = [a, b, c, d];
        if (unreadableReason(ids)) continue;
        DRAWS.push({ ids, chart: buildPrashnaKundali(ids).chart });
      }
const h5 = (yes: boolean, figure?: number) =>
  DRAWS.find((d) => (d.chart[5][0] === "-") === yes && (figure === undefined || patternToFigureId(d.chart[5]) === figure))!.ids;
const YES = h5(true);
const NO = h5(false);

describe("lookup tables (notes Prashna Samooh rules, Final book gaps)", () => {
  it("colour, deity, day: every figure has an entry except Jamaat's day (its line is read as Farha's)", () => {
    for (let id = 1; id <= 16; id++) {
      expect(LUCKY_COLOUR[id].text).toBeTruthy();
      expect(DEITY[id].text).toBeTruthy();
      if (id !== 4) expect(DAILY[id].text).toBeTruthy();
    }
    expect(DAILY[4]).toBeUndefined();
    expect(DAILY[5].text).toMatch(/children/);
    expect(YEAR_GOOD.length + YEAR_AVERAGE.length).toBe(10);
  });
  it("lucky colour reads House 11; Ijjatma and Tarikh come from the Final book", () => {
    expect(runProcedure(q(11, 16), chartWith({ 11: 4 }))!.headline).toBe("Lucky colour: Green.");
    expect(runProcedure(q(11, 16), chartWith({ 11: 13 }))!.headline).toBe("Lucky colour: Pink.");
    expect(runProcedure(q(11, 16), chartWith({ 11: 15 }))!.lines.join(" ")).toMatch(/p\. 347/);
  });
  it("deity reads House 5 (notes 5.2.7 Q14), with the family-tradition caveat", () => {
    const r = runProcedure(q(9, 4), chartWith({ 5: 4, 9: 9 }))!;
    expect(r.headline).toMatch(/Balaji/);
    expect(r.lines.join(" ")).toMatch(/traditional in your family/);
    expect(runProcedure(q(9, 4), chartWith({ 5: 12 }))!.headline).toMatch(/Hanuman/);
    expect(r.coverage).toBe("FULL");
  });
  it("day and New Year read H9 + H1", () => {
    // H9 Lahyan (#1) + H1 Qabz-ul-Dakhil (#2): find the sum and check both readings follow it.
    const c = chartWith({ 9: 1, 1: 2 });
    const id = patternToFigureId(addFigure(c[9], c[1]));
    const r = runProcedure(q(9, 9), c)!;
    if (DAILY[id]) expect(r.headline).toContain(DAILY[id].text);
    expect(r.headline).toMatch(YEAR_GOOD.includes(id) ? /very well/ : YEAR_AVERAGE.includes(id) ? /average/ : /not go as you wish/);
  });
  it("Farha in H9 + H1 reads the children line (owner ruling 2026-12-22); Jamaat reports the gap", () => {
    const castFor = (target: number) => {
      let c: PrashnaChart | null = null;
      for (let a = 1; a <= 16 && !c; a++)
        for (let b = 1; b <= 16 && !c; b++) if (patternToFigureId(addFigure(getFigurePattern(a), getFigurePattern(b))) === target) c = chartWith({ 9: a, 1: b });
      return c!;
    };
    const farha = runProcedure(q(9, 9), castFor(5))!;
    expect(farha.headline).toMatch(/Happiness from children/);
    expect(farha.headline).toMatch(/very well/);
    expect(farha.coverageNote).toBeUndefined();
    const jamaat = runProcedure(q(9, 9), castFor(4))!;
    expect(jamaat.headline).toMatch(/no reading in the sources/);
    expect(jamaat.coverageNote).toMatch(/Jamaat/);
  });
});

describe("comparison of options", () => {
  it("guided comparisons carry a COMPARE session on their formula", () => {
    const { chart } = buildPrashnaKundali(YES);
    expect(runProcedure(q(10, 3), chart)!.session).toEqual({ kind: "COMPARE", house: 10, formula: [10, 1] });
    expect(runProcedure(q(2, 45), chart)!.session).toEqual({ kind: "COMPARE", house: 2, formula: [2, 1] });
    expect(runProcedure(q(2, 3), chart)!.coverage).toBe("DERIVED");
  });
  it("Yes beats No, then auspiciousness decides", () => {
    const yesDraw = DRAWS.find((d) => calculateQuestion(10, "AGAM", d.chart, { formulaHouses: [10, 1] }).status === "YES")!;
    const noDraw = DRAWS.find((d) => calculateQuestion(10, "AGAM", d.chart, { formulaHouses: [10, 1] }).status === "NO")!;
    const r = compareOptions(10, [10, 1], [
      { label: "Job A", ids: noDraw.ids },
      { label: "Job B", ids: yesDraw.ids },
    ]);
    expect(r.leaders).toEqual([1]);
    expect(r.headline).toMatch(/^Job B is the better option: it gives Yes/);
  });
  it("identical casts are level; a single option asks for more casts", () => {
    expect(compareOptions(10, [10, 1], [{ label: "A", ids: YES }]).headline).toMatch(/at least two/);
    const r = compareOptions(10, [10, 1], [
      { label: "A", ids: YES },
      { label: "B", ids: YES },
    ]);
    expect(r.leaders).toEqual([0, 1]);
    expect(r.headline).toMatch(/level/);
  });
  it("unreadable casts are not ranked", () => {
    const banned: FourIds = [4, 4, 4, 4]; // House 1 Jamaat: Amavasya
    const r = compareOptions(10, [10, 1], [
      { label: "A", ids: banned },
      { label: "B", ids: YES },
    ]);
    expect(r.rows[0].unreadable).toMatch(/Amavasya/);
    expect(r.order).toEqual([1]);
  });
});

describe("numeric bracketing (notes 5.2.3 item 2)", () => {
  const opts = { step: 10, resolution: 1 };
  it("follows the notes' example: No at 250, test 240; Yes at 240, narrow inside", () => {
    let r = bracketSession([{ value: 250, ids: NO }], opts);
    expect(r.next).toBe(240);
    r = bracketSession([{ value: 250, ids: NO }, { value: 240, ids: YES }], opts);
    expect(r.next).toBe(245);
    r = bracketSession([{ value: 250, ids: NO }, { value: 240, ids: YES }, { value: 245, ids: YES }, { value: 248, ids: NO }, { value: 246, ids: YES }, { value: 247, ids: NO }], opts);
    expect(r.done).toBe(true);
    expect(r.headline).toMatch(/predicted value is 246/);
  });
  it("Yes with no upper bound tests higher; conflicts are flagged", () => {
    expect(bracketSession([{ value: 250, ids: YES }], opts).next).toBe(260);
    const r = bracketSession([{ value: 250, ids: YES }, { value: 240, ids: NO }], opts);
    expect(r.contradiction).toMatch(/conflict/);
    expect(r.next).toBeNull();
  });
  it("decimal resolution for prices", () => {
    const r = bracketSession([{ value: 70000, ids: YES }, { value: 70100, ids: NO }], { step: 100, resolution: 0.5 });
    expect(r.next).toBe(70050);
  });
});

describe("unknown date of birth (notes 5.2.3 item 3)", () => {
  it("asks the tentative year first, then +/-1, +/-2", () => {
    expect(dobSession(1976, []).nextQuestion!.question).toBe("Was the querent born in 1976?");
    expect(dobSession(1976, [{ ids: NO }]).nextQuestion!.question).toBe("Was the querent born in 1975?");
  });
  it("breaks ties between Yes years by superiority: Bayaz #9 beats Humra #8 and Ijjatma #15 (the notes' example)", () => {
    const y9 = h5(true, 9);
    const y8 = h5(true, 8);
    const y15 = h5(true, 15);
    // order asked: 1976, 1975, 1977, 1974, 1978
    const r = dobSession(1976, [{ ids: y8 }, { ids: NO }, { ids: y15 }, { ids: y9 }, { ids: NO }]);
    expect(r.year).toBe(1974);
    expect(r.nextQuestion!.question).toBe("Was the querent born between January and June?");
  });
  it("halves months then dates down to one day (17 May 1974)", () => {
    const years = [{ ids: NO }, { ids: NO }, { ids: NO }, { ids: YES }, { ids: NO }]; // 1974
    // Jan-Jun? Yes. Jan-Mar? No -> Apr-Jun. April? No. May? Yes.
    const months = [YES, NO, NO, YES].map((ids) => ({ ids }));
    // 1-15? No -> 16-31. 16-23? Yes. 16-19? Yes. 16-17? Yes. 16? No -> 17.
    const dates = [NO, YES, YES, YES, NO].map((ids) => ({ ids }));
    const r = dobSession(1976, [...years, ...months, ...dates]);
    expect(r.stage).toBe("DONE");
    expect(r.headline).toMatch(/17 May 1974/);
    expect(r.rows.filter((x) => x.stage === "DATE")[0].question).toBe("Was the querent born between 1 and 15 May 1974?");
  });
  it("fails cleanly when no year gives Yes; banned casts repeat the same question", () => {
    expect(dobSession(1976, Array(5).fill({ ids: NO })).stage).toBe("FAILED");
    const r = dobSession(1976, [{ ids: [4, 4, 4, 4] }]);
    expect(r.rows[0].unreadable).toBeTruthy();
    expect(r.nextQuestion!.question).toBe("Was the querent born in 1976?");
  });
});
