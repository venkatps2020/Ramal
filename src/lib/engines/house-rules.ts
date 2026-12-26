// Classical Prashna Samooh rules (Phase 3): the short Q&A rules at the end of each house section of the notes
// (x.y.6 / x.y.7), computed on a chart. Rule data: data/house-rules.ts, which follows the Final Ramal book
// pp. 318-349 exactly (owner ruling 2026-12-26).
import { PLANET_SECTORS } from "@/lib/data/class-notes";
import { FIGURES } from "@/lib/data/figures";
import { GRADE_ORDER, SUPERIORITY_RANK } from "@/lib/data/book-lookups";
import { NOTES_MATRIX } from "@/lib/data/notes-matrix";
import { CLASSICAL_RULES, type ClassicalRule, type Formula, type Outcome, type RulePart, type Sel } from "@/lib/data/house-rules";
import { addFigure, patternsEqual } from "@/lib/engines/figure";
import { patternToFigureId } from "@/lib/engines/casting";
import { JUDGEMENT_RULES } from "@/lib/engines/judgement";
import type { FigurePattern, PrashnaChart } from "@/lib/types";

export type Tone = "good" | "mid" | "bad" | "info";
export interface ReadingLine {
  text: string;
  tone: Tone;
}
export interface RuleReading {
  key: string;
  /** "H1 + H4 = Jamaat (#4)", one per part that was computed. */
  working: string[];
  lines: ReadingLine[];
  /** True when a part needs a second chart that was not supplied. */
  needsSecondCast: boolean;
}

const fig = (id: number) => FIGURES.find((f) => f.id === id)!;
export const figLabel = (id: number) => `${fig(id).sourceName} (#${id})`;
const idOf = (p: FigurePattern) => patternToFigureId(p);

// ---------------------------------------------------------------------------- selectors
const GRADES: Record<string, string[]> = {
  SHUBH: ["Extremely Auspicious", "Auspicious", "Moderately Auspicious"],
  STRONG: ["Extremely Auspicious", "Auspicious"],
  MOD_SHUBH: ["Moderately Auspicious"],
  ASHUBH: ["Inauspicious", "Extremely Inauspicious", "Moderately Inauspicious"],
  MODERATE: ["Moderate"],
};
export function matches(sel: Sel, id: number): boolean {
  if (Array.isArray(sel)) return sel.includes(id);
  if ("any" in sel) return sel.any.some((s) => matches(s, id));
  const f = fig(id);
  if (sel.nature && !sel.nature.includes(f.nature)) return false;
  if (sel.grade && !sel.grade.some((g) => GRADES[g].includes(f.auspiciousness))) return false;
  return true;
}

// ---------------------------------------------------------------------------- formulas
export function evalFormula(f: Formula, chart: PrashnaChart): FigurePattern {
  const parts = f.map((x) => (typeof x === "number" ? chart[x] : evalFormula(x, chart)));
  return parts.reduce((a, b) => addFigure(a, b));
}
export function formulaText(f: Formula): string {
  const t = f.map((x) => (typeof x === "number" ? `H${x}` : `(${formulaText(x)})`));
  return t.join(" + ");
}
function workingLine(f: Formula, chart: PrashnaChart, prefix = ""): string {
  const id = idOf(evalFormula(f, chart));
  const f1 = fig(id);
  const what = f.length === 1 && typeof f[0] === "number" ? `House ${f[0]} holds` : `${formulaText(f)} =`;
  return `${prefix}${what} ${figLabel(id)}: ${f1.auspiciousness}, ${f1.nature.toLowerCase()}.`;
}

const NOT_LISTED = "The book does not name this figure for this question, so it gives no answer.";

function readPart(rule: ClassicalRule, part: RulePart, chart: PrashnaChart): { working: string; lines: ReadingLine[] } {
  const formula = part.formula ?? rule.formula!;
  const id = idOf(evalFormula(formula, chart));
  const lines: ReadingLine[] = [];
  if (part.table) {
    const t = part.table[id];
    lines.push(t ? { text: t, tone: "info" } : { text: part.otherwise ?? "The notes give no entry for this figure.", tone: "info" });
    for (const r of part.refs?.[id] ?? []) if (part.table[r]) lines.push({ text: `${figLabel(r)}: ${part.table[r]}`, tone: "info" });
  } else {
    const hit: Outcome | undefined = part.outcomes!.find((o) => matches(o.when, id));
    if (hit) lines.push({ text: hit.text, tone: hit.tone });
    else if (part.otherwise !== "") lines.push({ text: part.otherwise ?? NOT_LISTED, tone: part.otherwise ? part.otherwiseTone ?? "bad" : "info" });
  }
  return { working: workingLine(formula, chart, part.label ? `${part.label}: ` : ""), lines };
}

// ---------------------------------------------------------------------------- custom rules
function strength(id: number): [number, number] {
  return [(GRADE_ORDER as readonly string[]).indexOf(fig(id).auspiciousness), SUPERIORITY_RANK[id]];
}
function stronger(a: number, b: number): -1 | 0 | 1 {
  const [x, y] = [strength(a), strength(b)];
  if (x[0] !== y[0]) return x[0] < y[0] ? -1 : 1;
  if (x[1] !== y[1]) return x[1] < y[1] ? -1 : 1;
  return 0;
}
const shubh = (id: number) => GRADES.SHUBH.includes(fig(id).auspiciousness);
const ashubh = (id: number) => GRADES.ASHUBH.includes(fig(id).auspiciousness);

const TAKRAR_TEXT: Record<number, string> = {
  2: "You will suffer from illness, heavy expenses and worries.",
  3: "You will face trouble because of brothers or sisters.",
  4: "You will face trouble due to loss of property or real estate.",
  5: "You will experience sorrow from your children.",
  6: "Illnesses will trouble you.",
  8: "Sorrow due to lack of money will persist.",
  9: "You will face trouble because of living in a foreign or distant land.",
  10: "You will face trouble from the government or authorities.",
  11: "You will suffer deep grief from separation from loved ones.",
  12: "You will be troubled by theft and enemies.",
};

type Custom = (chart: PrashnaChart, opts: ReadOptions) => { working: string[]; lines: ReadingLine[] };
const CUSTOM: Record<string, Custom> = {
  TAKRAR_H1: (chart) => {
    const id1 = idOf(chart[1]);
    const where = Array.from({ length: 15 }, (_, i) => i + 2).filter((h) => patternsEqual(chart[h], chart[1]));
    const working = [`House 1 holds ${figLabel(id1)}; it repeats in ${where.length ? `House ${where.join(", ")}` : "no other house"}.`];
    if (where.length === 0) return { working, lines: [{ text: "The 1st figure does not repeat anywhere: old age will pass in a normal, ordinary way.", tone: "good" }] };
    const lines: ReadingLine[] = [];
    const late = where.filter((h) => h >= 13);
    for (const h of where.filter((x) => x < 13))
      lines.push(TAKRAR_TEXT[h] ? { text: `Repeats in House ${h}: ${TAKRAR_TEXT[h]}`, tone: "bad" } : { text: `Repeats in House ${h}: the book gives no reading for House ${h}.`, tone: "info" });
    if (late.length) lines.push({ text: `Repeats in House ${late.join(", ")}: death will occur naturally, due to old age.`, tone: "mid" });
    return { working, lines };
  },
  LINES_MOD7: (chart) => {
    let n = 0;
    for (let h = 1; h <= 16; h++) n += chart[h].filter((s) => s === "-").length;
    const r = n % 7;
    const day = ["Moon (Monday)", "Saturn (Saturday)", "Jupiter (Thursday)", "Mars (Tuesday)", "Sun (Sunday)", "Venus (Friday)", "Mercury (Wednesday)"][r];
    return { working: [`Lines (Rekhas) across all 16 houses: ${n}; ${n} / 7 leaves ${r}.`], lines: [{ text: `Lucky planet and day: ${day}. The planet of the lucky weekday is auspicious for you.`, tone: "good" }] };
  },
  DOTS_MOD4: (chart) => {
    let n = 0;
    for (let h = 1; h <= 16; h++) n += chart[h].filter((s) => s === "0").length;
    const r = n % 4;
    const t: Record<number, ReadingLine> = {
      1: { text: "You will end up making an enemy.", tone: "bad" },
      2: { text: "Friendship will remain.", tone: "good" },
      3: { text: "There will be neither enmity nor friendship.", tone: "mid" },
      0: { text: "There will be deceit or insincerity in the heart.", tone: "bad" },
    };
    return { working: [`Dots (Bindus) across all 16 houses: ${n}; ${n} / 4 leaves ${r}.`], lines: [t[r]] };
  },
  LAWYER_CASE: (chart) => {
    const h2 = idOf(chart[2]);
    const h10 = idOf(chart[10]);
    const ok2 = [1, 10, 5, 16].includes(h2);
    const ok10 = [2, 11, 14].includes(h10);
    const working = [`House 2 holds ${figLabel(h2)}; House 10 holds ${figLabel(h10)}.`];
    if (!(ok2 && ok10)) {
      const miss = [!ok2 && "House 2 needs Lahyan, Nusratul Kharij, Farha or Tareekh", !ok10 && "House 10 needs Kabjatul Dakhil, Nusratul Dakhil or Utpatul Dakhil"].filter(Boolean).join("; ");
      return { working, lines: [{ text: `Not profitable: ${miss}.`, tone: "bad" }] };
    }
    const rep = [1, 2, 4, 5, 7, 11, 16].filter((h) => (patternsEqual(chart[h], chart[2]) && h !== 2) || (patternsEqual(chart[h], chart[10]) && h !== 10));
    return {
      working,
      lines: [
        { text: "Favourable: accept the case (or hire this lawyer).", tone: "good" },
        rep.length ? { text: `The figures repeat in House ${rep.join(", ")}: even more favourable.`, tone: "good" } : { text: "They do not repeat in Houses 1, 2, 4, 5, 7, 11 or 16.", tone: "info" },
      ],
    };
  },
  SECOND_MARRIAGE: (chart, opts) => {
    const v = (f: Formula) => idOf(evalFormula(f, chart));
    const out: ReadingLine[] = [];
    const working: string[] = [];
    if (opts.gender !== "MALE") {
      const a = v([1, 4]);
      const b = v([10, 1]);
      const fin = v([[1, 4], [10, 1]]);
      working.push(`Woman asking: H1 + H4 = ${figLabel(a)}; H10 + H1 = ${figLabel(b)}; together ${figLabel(fin)}.`);
      if (shubh(fin)) out.push({ text: "The final figure is auspicious: she will find happiness in a second marriage.", tone: "good" });
      if (ashubh(a) && ashubh(b)) out.push({ text: "Both sums are inauspicious: a second marriage is difficult; happiness lies only with the first husband.", tone: "bad" });
      if (shubh(a) && shubh(b)) {
        const c = stronger(a, b);
        out.push(
          c < 0
            ? { text: "Both sums are auspicious and H1 + H4 is stronger: a second marriage is impossible.", tone: "bad" }
            : c > 0
              ? { text: "Both sums are auspicious and H1 + H10 is stronger: there is no obstacle to a second marriage.", tone: "good" }
              : { text: "Both sums are auspicious and equally strong: the notes give no reading for a tie.", tone: "info" }
        );
      }
    }
    if (opts.gender !== "FEMALE") {
      const a = v([1, 7]);
      const b = v([1, 12]);
      const fin = v([[1, 7], [1, 12]]);
      working.push(`Man asking: H1 + H7 = ${figLabel(a)}; H1 + H12 = ${figLabel(b)}; together ${figLabel(fin)}.`);
      if (shubh(fin) && shubh(b)) out.push({ text: "The final figure and H1 + H12 are auspicious: he will marry a second woman and find happiness.", tone: "good" });
      if (ashubh(b) && shubh(a)) out.push({ text: "H1 + H12 is inauspicious and H1 + H7 auspicious: he will not find a second wife to his liking; only the first wife brings happiness.", tone: "mid" });
      if (ashubh(a) && ashubh(b)) out.push({ text: "Both sums are inauspicious: happiness from neither the first nor the second wife.", tone: "bad" });
      if (shubh(a) && shubh(b)) {
        const c = stronger(a, b);
        out.push(
          c < 0
            ? { text: "Both sums are auspicious and H1 + H7 is stronger: a second marriage cannot happen.", tone: "bad" }
            : c > 0
              ? { text: "Both sums are auspicious and H1 + H7 is weaker: a second marriage will happen as desired.", tone: "good" }
              : { text: "Both sums are auspicious and equally strong: the notes give no reading for a tie.", tone: "info" }
        );
      }
    }
    if (out.length === 0) out.push({ text: "None of the conditions the notes list applies to these figures.", tone: "info" });
    return { working, lines: out };
  },
  THEFT_REPEAT: (chart) => {
    const ids = Array.from({ length: 16 }, (_, i) => idOf(chart[i + 1]));
    const rep = [8, 13, 3, 10].filter((id) => ids.filter((x) => x === id).length > 1);
    return {
      working: [`Humra, Naki, Kabjatul Kharij and Nusratul Kharij appear ${[8, 13, 3, 10].map((id) => `${ids.filter((x) => x === id).length}x`).join(", ")} in the chart.`],
      lines: [rep.length ? { text: `${rep.map(figLabel).join(" and ")} repeat${rep.length === 1 ? "s" : ""}: a theft has definitely occurred.`, tone: "bad" } : { text: "None of them repeats: no theft has taken place.", tone: "good" }],
    };
  },
  WISH: (chart) => {
    const f = evalFormula([[1, 11], [1, 12]], chart);
    const where = Array.from({ length: 16 }, (_, i) => i + 1).filter((h) => patternsEqual(chart[h], f));
    return {
      working: [`(H1 + H11) + (H1 + H12) = ${figLabel(idOf(f))}; it appears in ${where.length ? `House ${where.join(", ")}` : "no house of the chart"}.`],
      lines: [where.length ? { text: "The final figure appears in the chart: your wish will be fulfilled.", tone: "good" } : { text: "The final figure does not appear in the chart: the wish is not fulfilled.", tone: "bad" }],
    };
  },
  MISSING_ALIVE: (chart) => {
    let n = 0;
    for (let h = 1; h <= 15; h++) n += chart[h].filter((s) => s === "0").length;
    return {
      working: [`Dots (Bindus) in Houses 1 to 15: ${n} (threshold 32).`],
      lines: [n >= 32 ? { text: "32 or more: the missing person is alive.", tone: "good" } : { text: "Fewer than 32: the missing person is not alive.", tone: "bad" }],
    };
  },
  DREAM: (chart) => {
    const id = idOf(evalFormula([1, 9], chart));
    const f = fig(id);
    return {
      working: [`H1 + H9 = ${figLabel(id)}: ${f.auspiciousness}, ${f.nature.toLowerCase()}.`],
      lines: [
        { text: `Read the dream by the meaning of ${f.sourceName}: ${NOTES_MATRIX[String(id)]["9"]}`, tone: shubh(id) ? "good" : ashubh(id) ? "bad" : "mid" },
        { text: "Meaning from the notes' 16 x 16 table (chapter 10), figure in House 9.", tone: "info" },
      ],
    };
  },
  CHILD_GENDER: (chart) => {
    const id = idOf(evalFormula([[1, 7], 5], chart));
    const g = fig(id).gender;
    // Book p. 329: masculine = son, feminine = daughter, neuter (of either leaning) = daughter or kinnar.
    const line: ReadingLine =
      g === "Male"
        ? { text: "A masculine figure: a son will be born.", tone: "info" }
        : g === "Female"
          ? { text: "A feminine figure: a daughter will be born.", tone: "info" }
          : { text: "A neuter figure: a daughter or a kinnar (intersex child) may be born.", tone: "info" };
    return { working: [`(H1 + H7) + H5 = ${figLabel(id)}; gender ${g}.`], lines: [line] };
  },
  CHILDREN: (chart) => {
    const r = JUDGEMENT_RULES.find((x) => x.id === "R16")!.compute!(chart, {});
    return { working: [r.detail], lines: [{ text: /^\d+$/.test(r.answer) ? `${r.answer} children.` : `${r.answer}.`, tone: /^\d+$/.test(r.answer) ? "good" : "info" }] };
  },
  THIEF: (chart) => {
    const r = JUDGEMENT_RULES.find((x) => x.id === "R26")!.compute!(chart, {});
    return { working: [r.detail], lines: [{ text: r.answer, tone: "info" }] };
  },
  TEXT_ONLY: () => ({ working: [], lines: [] }),
};

export interface ReadOptions {
  /** Second chart for parts that ask for a new cast. */
  second?: PrashnaChart | null;
  /** Querent's gender, for the second-marriage rule; both readings are shown when not given. */
  gender?: "MALE" | "FEMALE";
}
export function readRule(rule: ClassicalRule, chart: PrashnaChart, opts: ReadOptions = {}): RuleReading {
  if (rule.custom) {
    const r = CUSTOM[rule.custom](chart, opts);
    return { key: rule.key, working: r.working, lines: [...r.lines, ...(rule.advice ? [{ text: rule.advice, tone: "info" as Tone }] : [])], needsSecondCast: false };
  }
  const working: string[] = [];
  const lines: ReadingLine[] = [];
  const perPart: Array<{ cast: number; formula: string; lines: ReadingLine[] }> = [];
  let needsSecondCast = false;
  for (const part of rule.parts!) {
    const c = part.cast === 2 ? opts.second : chart;
    if (!c) {
      needsSecondCast = true;
      continue;
    }
    const r = readPart(rule, part, c);
    working.push(part.cast === 2 ? `Second chart: ${r.working}` : r.working);
    perPart.push({ cast: part.cast ?? 1, formula: String(part.formula ?? rule.formula), lines: r.lines });
  }
  // Two parts that read the same figure: "not named" from one must not sit beside an answer from the other.
  for (const p of perPart) {
    const answered = perPart.some((o) => o !== p && o.cast === p.cast && o.formula === p.formula && o.lines.some((l) => l.text !== NOT_LISTED));
    lines.push(...p.lines.filter((l) => !(answered && l.text === NOT_LISTED)));
  }
  return { key: rule.key, working, lines, needsSecondCast };
}
export function rulesForHouse(house: number): ClassicalRule[] {
  return CLASSICAL_RULES.filter((r) => r.house === house);
}

/** Class points that apply to this question on this chart. Shown apart from the book's answer, never merged into it. */
export function classNotes(rule: ClassicalRule, chart: PrashnaChart, reading: RuleReading): string[] {
  const at = (formula: Formula) => fig(idOf(evalFormula(formula, chart)));
  switch (rule.key) {
    case "5.1":
      return reading.lines.some((l) => l.tone === "good")
        ? []
        : [`If you are not giving a clear Yes, do not say "never". Say there is no combination for a child just now, suggest asking again after six months to a year, and meanwhile worship of ${at([5]).lord}, the planet of House 5.`];
    case "5.2":
      return ["For present-day families, a count of 2 may be read as 1, and 3 as 2. Use your judgement."];
    case "5.8":
      return ["A neuter figure does not have to mean a transgender child. It can mean mixed traits: a gentle, soft-natured boy or a bold, boyish girl."];
    case "5.16": {
      const planet = at([5]).lord;
      const sectors = PLANET_SECTORS[planet];
      return sectors ? [`Sector to watch: House 5 holds a ${planet} figure, so expect more movement in ${sectors}. This does not say whether it goes up or down.`] : [];
    }
    case "6.4":
      return ["The same reading applies before you stand as someone's bank guarantor."];
    case "7.1": {
      const f = at([1, 7]);
      return (f.nature === "DAKHIL" || f.nature === "SABIT") && ashubh(f.id) ? ["The class reads an inauspicious Dakhil or Sabit figure here as: the marriage will happen, but with difficulty."] : [];
    }
    default:
      return [];
  }
}

export interface AnswerRow {
  figures: string;
  text: string;
  /** This row is the one the cast formed. */
  formed: boolean;
}
export interface AnswerTable {
  title: string;
  rows: AnswerRow[];
}

/** Every answer the rule gives, figure by figure. Empty for the counting and special-procedure rules. */
export function answerTables(rule: ClassicalRule, chart: PrashnaChart, second: PrashnaChart | null = null): AnswerTable[] {
  return (rule.parts ?? []).map((part) => {
    const formula = part.formula ?? rule.formula!;
    const c = part.cast === 2 ? second : chart;
    const id = c ? idOf(evalFormula(formula, c)) : null;
    const names = (ids: number[]) => ids.map((i) => fig(i).sourceName).join(", ");
    const row = (ids: number[], text: string): AnswerRow => ({ figures: names(ids), text, formed: id !== null && ids.includes(id) });
    let left = FIGURES.map((f) => f.id);
    const rows: AnswerRow[] = [];
    if (part.table) {
      for (const i of left.filter((x) => part.table![x])) rows.push(row([i], part.table[i]));
      left = left.filter((x) => !part.table![x]);
    } else {
      // First matching outcome wins, so a figure is listed only once.
      for (const o of part.outcomes!) {
        const ids = left.filter((i) => matches(o.when, i));
        if (ids.length) rows.push(row(ids, o.text));
        left = left.filter((i) => !ids.includes(i));
      }
    }
    if (left.length) rows.push(row(left, part.otherwise || "No answer is given for these figures."));
    return { title: `${part.label ? `${part.label}: ` : ""}${formulaText(formula)}${part.cast === 2 ? " (second chart)" : ""}`, rows };
  });
}
