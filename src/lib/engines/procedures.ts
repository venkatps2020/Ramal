// Guided procedures: the 108 consultation questions whose rule cell in Ramal_Shastra_Notes_Final.docx is a procedure
// rather than a plain Yes/No (Direct technique tables, the 5-step investment check, house counts, witness-house
// anatomy checks, inclusive chaining, trikona audits, parity checks, the 31-question index, ...).
//
// Every procedure is computed from the 16-place Prashna Kundali. `coverage` says how much of the procedure the notes
// actually define:
//   FULL    -- the notes give the complete rule; the output is its result.
//   PARTIAL -- the notes define the formula and the figure categories but not every step; the output computes what is
//              defined and says what is not.
//   DERIVED -- the sources name the procedure but give no rule; the rule is built from rules they do give and says so.
// Procedures that need more than one cast (comparisons, bracketing, DOB elimination) carry a `session`; the UI then
// records the further casts (see engines/multi-cast.ts).
import { FIGURES } from "@/lib/data/figures";
import { NOTES_MATRIX } from "@/lib/data/notes-matrix";
import { techniqueByKey, techniqueRows } from "@/lib/data/technique-tables";
import { addFigure } from "@/lib/engines/figure";
import { isAshubh, isShubh, natureOf, sthirFigureFor } from "@/lib/engines/judgement";
import { patternToFigureId } from "@/lib/engines/casting";
import { calculateQuestion } from "@/lib/engines/prediction";
import { prastarForChart } from "@/lib/engines/prastar";
import { banReasons, banSentence } from "@/lib/engines/ban";
import { DAILY as DAILY_TODAY, DAILY_JAMAAT_GAP, DEITY, LUCKY_COLOUR, YEAR_SOURCE, yearReading } from "@/lib/data/book-lookups";
import type { NotesQuestion } from "@/lib/types/notes";
import type { AgamNirgam, FigurePattern, PrashnaChart } from "@/lib/types";

export interface ProcedureResult {
  /** Short name of the procedure. */
  title: string;
  /** One-line answer. */
  headline: string;
  /** Supporting lines: the figures read, the table row applied, caveats. */
  lines: string[];
  /** FULL: the sources give the rule. PARTIAL: some steps are undefined. DERIVED: built from the sources' general rules. */
  coverage: "FULL" | "PARTIAL" | "DERIVED";
  /** What the sources leave undefined, or how a DERIVED rule was built. */
  coverageNote?: string;
  /** Present when the procedure needs further casts (one per option or per step); the UI shows a session tool. */
  session?: ProcedureSession;
}
export type ProcedureSession = { kind: "COMPARE"; house: number; formula: number[] } | { kind: "BRACKET" } | { kind: "DOB" };

export function isGuided(q: NotesQuestion): boolean {
  return q.note !== null;
}

// ---------------------------------------------------------------------------- helpers
export const nameOf = (id: number) => FIGURES.find((f) => f.id === id)!.sourceName;
export const idOf = (p: FigurePattern) => patternToFigureId(p);
export const labelOf = (p: FigurePattern) => `${nameOf(idOf(p))} (#${idOf(p)})`;
const house = (chart: PrashnaChart, h: number) => chart[h];
export const sum = (chart: PrashnaChart, hs: number[]) => hs.map((h) => chart[h]).reduce((a, b) => addFigure(a, b));
export const sumText = (hs: number[]) => hs.map((h) => `H${h}`).join(" + ");
export const ausp = (p: FigurePattern) => sthirFigureFor(p)!.auspiciousness;
export function quality(p: FigurePattern): "Shubh" | "Ashubh" | "Medium" {
  return isShubh(p) ? "Shubh" : isAshubh(p) ? "Ashubh" : "Medium";
}
export const lineOrDot = (p: FigurePattern) => (p[0] === "-" ? "Line (Rekha)" : "Dot (Bindu)");

/** Four Question States (notes 2.2.2, 2.13.1): Aagam = Dakhil, Nirgam = Kharij, Sthir = Sabit, Dwiswabhav = Munqalib. */
function stateOf(p: FigurePattern): "Aagam" | "Nirgam" | "Sthir" | "Dwiswabhav" {
  switch (natureOf(p)) {
    case "DAKHIL":
      return "Aagam";
    case "KHARIJ":
      return "Nirgam";
    case "SABIT":
      return "Sthir";
    default:
      return "Dwiswabhav";
  }
}

/** Houses named in a "H12 + H10 + H1" style formula inside the rule or the question text. */
function formulaFromText(...texts: string[]): number[] | null {
  for (const t of texts) {
    const m = t.match(/\bH\d+(?:\s*\+\s*H\d+)+/);
    if (m) return [...m[0].matchAll(/H(\d+)/g)].map((x) => Number(x[1]));
  }
  return null;
}

function defaultFormula(h: number): number[] {
  return h === 5 || h >= 13 ? [h] : [h, 1];
}

export function techniqueResult(key: string, title: string, inspected: number, chart: PrashnaChart, extra: string[] = []): ProcedureResult {
  const p = chart[inspected];
  const id = idOf(p);
  const rows = techniqueRows(key, id);
  const lines = [
    `House ${inspected} holds ${labelOf(p)} -- ${ausp(p)}, ${natureOf(p)?.toLowerCase()}.`,
    ...rows.map((r) => r.text),
    ...extra,
  ];
  const absent = techniqueByKey(key).absent ?? "The notes list no reading for this figure in this technique.";
  if (rows.length === 0) lines.push(absent);
  return {
    title,
    headline: rows.length > 0 ? rows.map((r) => r.text).join(" / ") : absent,
    lines,
    coverage: "FULL",
  };
}

// ---------------------------------------------------------------------------- Line / Dot (dual-framing) questions
function dualResult(q: NotesQuestion, chart: PrashnaChart, formula: number[]): ProcedureResult {
  const result = sum(chart, formula);
  const lineLabel = q.rule.match(/Line = ([^)]+)\)/)?.[1];
  const dotLabel = q.rule.match(/Dot = ([^)]+)\)/)?.[1];
  const line = result[0] === "-";
  const state = stateOf(result);
  let headline: string;
  let coverage: ProcedureResult["coverage"] = "FULL";
  let note: string | undefined;
  if (lineLabel && dotLabel) {
    headline = line ? lineLabel : dotLabel;
  } else if (lineLabel) {
    headline = line ? lineLabel : `Not so (the Dot reading of "${lineLabel}")`;
  } else {
    // Only the pairing of states is given (e.g. "Nirgam / Sthir", "Dwiswabhav / Sthir").
    headline = `${state} state (${line ? "Line" : "Dot"}): ${stateMeaning(state)}`;
    coverage = "PARTIAL";
    note = "The notes name the two states but give no wording for each; the result is reported as its Question State (notes 2.2.2: Aagam = Dakhil, Nirgam = Kharij, Sthir = Sabit, Dwiswabhav = Munqalib).";
  }
  return {
    title: `Line / Dot reading of ${sumText(formula)}`,
    headline,
    lines: [
      `${sumText(formula)} = ${labelOf(result)}: first symbol is a ${lineOrDot(result)}; question state ${state}.`,
      `Rule in the notes: ${q.rule}`,
    ],
    coverage,
    coverageNote: note,
  };
}

function stateMeaning(s: ReturnType<typeof stateOf>): string {
  return {
    Aagam: "incoming, the matter arrives or is acquired",
    Nirgam: "outgoing, the matter departs or leaves",
    Sthir: "stable, the status quo holds",
    Dwiswabhav: "dual / unstable, the outcome fluctuates",
  }[s];
}

// ---------------------------------------------------------------------------- 5-step investment check (notes 5.3)
const KENDRA = [1, 4, 7, 10];
const PANAPARA = [2, 5, 8, 11];
const APOKLIMA = [3, 6, 9, 12];

export function fiveStepInvestmentCheck(chart: PrashnaChart): ProcedureResult {
  const lord = (h: number) => FIGURES.find((f) => f.id === idOf(chart[h]))!.lord;
  const lords = [lord(9), lord(2)];
  const lines = [`Step 1: House 9 holds ${labelOf(chart[9])} (lord ${lords[0]}); House 2 holds ${labelOf(chart[2])} (lord ${lords[1]}).`];
  const groups: Array<[string, number[], string]> = [
    ["Step 2: Kendra houses (1, 4, 7, 10)", KENDRA, "FULL PROFIT and your money is completely safe."],
    ["Step 3: Panapara houses (2, 5, 8, 11)", PANAPARA, "AVERAGE growth and average security."],
    ["Step 4: Apoklima houses (3, 6, 9, 12)", APOKLIMA, "chances of FINANCIAL LOSS are high; recheck before investing."],
  ];
  for (const [name, hs, verdict] of groups) {
    const present = new Set(hs.map(lord));
    const both = lords.every((l) => present.has(l));
    lines.push(`${name}: lords present = ${[...present].join(", ")}; both of ${[...new Set(lords)].join(" and ")} present = ${both ? "yes" : "no"}.`);
    if (both) return { title: "5-step H9 & H2 investment check", headline: verdict, lines, coverage: "FULL" };
  }
  const fallback = addFigure(chart[9], chart[2]);
  lines.push(`Step 5: no group holds both lords, so H9 + H2 = ${labelOf(fallback)} (${ausp(fallback)}).`);
  const q = quality(fallback);
  return {
    title: "5-step H9 & H2 investment check",
    headline:
      q === "Shubh"
        ? "Safe and favourable returns (fallback figure is auspicious)."
        : q === "Ashubh"
          ? "Unsafe, poor returns (fallback figure is inauspicious)."
          : "Average safety and returns (fallback figure is moderate).",
    lines,
    coverage: "FULL",
  };
}

// ---------------------------------------------------------------------------- house-count techniques (notes 7.3)
function auspiciousCount(chart: PrashnaChart, hs: number[]) {
  const rows = hs.map((h) => ({ h, p: chart[h], good: isShubh(chart[h]) }));
  return { rows, count: rows.filter((r) => r.good).length };
}
function countLines(rows: Array<{ h: number; p: FigurePattern; good: boolean }>) {
  return rows.map((r) => `H${r.h}: ${labelOf(r.p)} -- ${ausp(r.p)}${r.good ? " (counts)" : ""}`);
}

export function incomeLegitimacy(chart: PrashnaChart): ProcedureResult {
  const hs = [1, 2, 5, 7, 8, 9, 10, 11];
  const { rows, count } = auspiciousCount(chart, hs);
  return {
    title: "Level & legitimacy of income (8-house count)",
    headline:
      count >= 4
        ? `${count} of 8 houses hold auspicious or moderately auspicious figures: steady income from legitimate/ethical sources.`
        : `Only ${count} of 8 houses hold auspicious or moderately auspicious figures: fluctuation and unethical/illegal money paths.`,
    lines: [...countLines(rows), "Notes: 4-6+ auspicious = steady and legitimate; mostly inauspicious = fluctuating or unethical."],
    coverage: "FULL",
  };
}

export function governmentGains(chart: PrashnaChart): ProcedureResult {
  const { rows, count } = auspiciousCount(chart, [10, 11]);
  return {
    title: "Benefit from government (H10 & H11 read directly)",
    headline:
      count === 2
        ? "Both auspicious: strong financial gains / income from government sources or contracts."
        : count === 1
          ? "Only one of H10 / H11 is auspicious: gains from government sources are partial."
          : "Neither is auspicious: little gain from government sources.",
    lines: countLines(rows),
    coverage: "PARTIAL",
    coverageNote: "The notes say auspicious figures in H10 and H11 indicate strong gains; they do not say what one auspicious figure means.",
  };
}

export function consultantEarnings(chart: PrashnaChart): ProcedureResult {
  const { rows, count } = auspiciousCount(chart, [1, 5, 11, 13, 16]);
  return {
    title: "Earnings as a consultant (H1, H5, H11, H13, H16)",
    headline: `${count} of 5 houses hold auspicious figures: the more, the higher your success and earnings as a consultant.`,
    lines: countLines(rows),
    coverage: "PARTIAL",
    coverageNote: "The notes give the rule 'the more auspicious figures, the higher the success' without thresholds.",
  };
}

// ---------------------------------------------------------------------------- witness-house anatomy (notes 9.1)
export function witnessConfirmation(chart: PrashnaChart, w: number): { quality: "Shubh" | "Ashubh" | "Medium"; text: string } {
  const ql = quality(chart[w]);
  return {
    quality: ql,
    text:
      ql === "Shubh"
        ? "auspicious: the result is rock-solid"
        : ql === "Ashubh"
          ? "inauspicious: the result is shaky / average"
          : "moderate: the result is average, neither confirmed nor denied",
  };
}

function witnessAnatomy(q: NotesQuestion, chart: PrashnaChart): ProcedureResult {
  const w = q.house;
  const p = chart[w];
  const ql = quality(p);
  const supported = q.topic.match(/\(H(\d+) Link\)/)?.[1];
  return {
    title: `Witness check: House ${w}`,
    headline:
      ql === "Shubh"
        ? `House ${w} holds an auspicious figure: the positive result is rock-solid; healing is confirmed.`
        : ql === "Ashubh"
          ? `House ${w} holds an inauspicious figure: the result is shaky / average; healing is not firmly confirmed.`
          : `House ${w} holds a moderate figure: the result is average / unconfirmed either way.`,
    lines: [
      `House ${w} holds ${labelOf(p)} -- ${ausp(p)}.`,
      supported ? `This confirms the condition read in House ${supported}.` : "",
      "Notes 9.1: a witness house confirms the result of the houses it supports; auspicious = rock-solid, inauspicious = shaky/average.",
    ].filter(Boolean),
    coverage: "FULL",
  };
}

// ---------------------------------------------------------------------------- inclusive chaining (notes 9.2)
function chainingResult(q: NotesQuestion, chart: PrashnaChart): ProcedureResult {
  const target = q.house;
  const math = q.topic.match(/\(([^()]*=\s*\d+)\)/)?.[1];
  const formula = [target, 1];
  const r = calculateQuestion(target, "AGAM", chart, { formulaHouses: formula });
  return {
    title: `Inclusive chaining to House ${target}`,
    headline: `${r.status === "YES" ? "Yes" : "No"}: ${sumText(formula)} = ${labelOf(r.resultFigure)}${r.sthanBali ? " (Sthan Bali)" : ""}.`,
    lines: [
      math ? `The relative sits at house ${math} (Start + N - 1, counting the starting house).` : `The chain lands on House ${target}.`,
      `Then House 1 is added at the end (notes 9.2): ${sumText(formula)} = ${labelOf(r.resultFigure)} (${ausp(r.resultFigure)}).`,
      `Agam question: a Line first symbol (or Sthan Bali) gives Yes.`,
    ],
    coverage: "FULL",
  };
}

// ---------------------------------------------------------------------------- trikona alignment audits
export const TRIKONA_HOUSES: Record<number, number[]> = { 13: [1, 5, 9, 13], 14: [2, 6, 10, 14], 15: [3, 7, 11, 15], 16: [4, 8, 12, 16] };

function trikonaAudit(q: NotesQuestion, chart: PrashnaChart): ProcedureResult {
  return trikonaForWitness(q.house, chart);
}

export function trikonaForWitness(witness: number, chart: PrashnaChart): ProcedureResult {
  const hs = TRIKONA_HOUSES[witness];
  const result = sum(chart, hs);
  const comps = hs.map((h) => ({ h, p: chart[h], q: quality(chart[h]) }));
  const good = comps.filter((c) => c.q === "Shubh").length;
  const rq = quality(result);
  return {
    title: `Trikona alignment audit (${sumText(hs)})`,
    headline:
      rq === "Shubh"
        ? "Aligned: the combined figure is auspicious."
        : rq === "Ashubh"
          ? "Not aligned: the combined figure is inauspicious."
          : "Mixed: the combined figure is moderate.",
    lines: [
      ...comps.map((c) => `H${c.h}: ${labelOf(c.p)} -- ${ausp(c.p)}`),
      `${sumText(hs)} = ${labelOf(result)} (${ausp(result)}); ${good} of 4 component figures are auspicious.`,
    ],
    coverage: "PARTIAL",
    coverageNote: "The notes give the four-house formula (section 3.4) but no wording for the result; it is judged by the combined figure's auspiciousness.",
  };
}

// ---------------------------------------------------------------------------- House 15 checks and the 31-question index
function parityCheck(chart: PrashnaChart): ProcedureResult {
  const p = chart[15];
  const bindus = p.filter((s) => s === "0").length;
  const even = bindus % 2 === 0;
  return {
    title: "House 15 parity audit",
    headline: even ? "Even count: the chart arithmetic is correct." : "Odd count: there is an arithmetic error; re-audit the chart.",
    lines: [`House 15 holds ${labelOf(p)} with ${bindus} Bindu(s) and ${4 - bindus} Rekha(s).`, "House 15 can only hold a figure with an even number of Bindus (0, 2 or 4)."],
    coverage: "FULL",
  };
}

function timingFilter(chart: PrashnaChart): ProcedureResult {
  const reasons = banReasons(chart);
  return {
    title: "Amavasya / Purnima timing filter",
    headline: reasons.length
      ? `Do not read today: ${reasons.map(banSentence).join(" ")} Postpone, or use Inqilab once.`
      : "No ban: neither House 15 nor House 1 shows four identical symbols.",
    lines: [
      `House 15: ${labelOf(chart[15])}; House 1: ${labelOf(chart[1])}.`,
      "Jamaat (all four Rekhas) indicates Amavasya and Tariq (all four Bindus) indicates Purnima (Final Ramal book p. 98).",
      "If the ban repeats after Inqilab, abandon the reading (notes 2.4).",
    ],
    coverage: "FULL",
  };
}

export function index31(q: Pick<NotesQuestion, "house">, chart: PrashnaChart): ProcedureResult {
  const pr = prastarForChart(chart);
  const f14 = chart[14];
  const f15 = chart[15];
  const f13 = chart[13];
  const lines = [
    `Figure 14 (House 14): ${labelOf(f14)}`,
    `Figure 15 (House 15): ${labelOf(f15)}`,
    `Figure 13 (House 13): ${labelOf(f13)}`,
    pr ? `These three fix Prastar ${pr.number} of 128; see "Prastar answers" for its 31 answers.` : "No Prastar matches.",
  ];
  const step1 = q.house === 14;
  return {
    title: step1 ? "31-question index, step 1 (House 14)" : "31-question index, shortcut (House 15)",
    headline: step1
      ? `House 14 Shakal: ${labelOf(f14)}.`
      : `House 15 Shakal: ${labelOf(f15)} (one of the 8 valid even figures); with House 14 it locates Prastar ${pr?.number ?? "?"}.`,
    lines,
    coverage: "FULL",
  };
}

export function newbornWealth(chart: PrashnaChart): ProcedureResult {
  const result = sum(chart, [5, 8, 15]);
  const ql = quality(result);
  return {
    title: "Wealth & fortune of the newborn (H5 + H8 + H15)",
    headline:
      ql === "Shubh"
        ? "Auspicious: ample wealth and prosperity."
        : ql === "Ashubh"
          ? "Inauspicious: financial struggle; the parents must support the child."
          : "Medium: moderate, so-so finances.",
    lines: [`H5 + H8 + H15 = ${labelOf(result)} (${ausp(result)}).`],
    coverage: "FULL",
  };
}

// ---------------------------------------------------------------------------- bracketing (Direct H5)
/** One step of the notes' bracketing (5.2.3 items 2 and 3): House 5 read directly, Line on top = Yes. */
export function bracketStep(chart: PrashnaChart, dob = false): ProcedureResult {
  const p = chart[5];
  const line = p[0] === "-";
  return {
    title: dob ? "Unknown date of birth: binary elimination (Direct H5)" : "Binary bracketing (Direct H5)",
    headline: dob
      ? line
        ? "Line: Yes, the year / month / date asked about matches."
        : "Dot: No, the year / month / date asked about does not match; the other half remains."
      : line
        ? "Line: Yes, the value asked about is reached; test a higher value next."
        : "Dot: No, the value asked about is not reached; test a lower value next.",
    lines: [
      `House 5 holds ${labelOf(p)} (${lineOrDot(p)}), read directly (House 5 is never +1).`,
      dob
        ? "Notes 5.2.3 item 3: test the tentative year +/- 2 one year per cast (ties go to the superior figure), then halve the month (January to June / July to December, then quarters, then single months) and the date (1 to 15 / 16 to 31, then 16 to 23 / 24 to 31, down to the exact date)."
        : "Notes 5.2.3 item 2: ask 'Will NDA get 250?'. Dot (No): test 240. Line (Yes): narrow the bracket (241, 245, 248) until Yes turns to No. The same bracketing applies to Sensex, gold and silver targets and to cricket runs and wickets.",
      "Each further value is a new question with its own cast; record them in the session below.",
    ],
    coverage: "FULL",
    session: dob ? { kind: "DOB" } : { kind: "BRACKET" },
  };
}

// ---------------------------------------------------------------------------- relocation (H4 vs H10) and comparisons
export function relocation(chart: PrashnaChart): ProcedureResult {
  const a = quality(chart[4]);
  const b = quality(chart[10]);
  let headline: string;
  if (a === "Ashubh" && b === "Shubh") headline = "H4 bad + H10 good: relocate / take the transfer.";
  else if (a === "Shubh" && b === "Ashubh") headline = "H4 good + H10 bad: stay put; the current place gives better stability.";
  else if (a === "Shubh" && b === "Shubh") headline = "Both good: the choice is yours.";
  else if (a === "Ashubh" && b === "Ashubh") headline = "Both bad: wait before moving.";
  else headline = "One figure is moderate; the notes give no verdict for that combination.";
  return {
    title: "Relocation / transfer (compare H4 with H10)",
    headline,
    lines: [`H4 (current place): ${labelOf(chart[4])} -- ${ausp(chart[4])}.`, `H10 (new place / transfer): ${labelOf(chart[10])} -- ${ausp(chart[10])}.`],
    coverage: a === "Medium" || b === "Medium" ? "PARTIAL" : "FULL",
    coverageNote: a === "Medium" || b === "Medium" ? "The notes' four cases cover only clearly good or clearly bad figures." : undefined,
  };
}

function comparative(q: NotesQuestion, chart: PrashnaChart): ProcedureResult {
  return compareProcedure(q.house, formulaFromText(q.rule) ?? defaultFormula(q.house), chart);
}
/** Choosing between options on `house` read with `formula` (e.g. H10 + H1): this cast scores the first option. */
export function compareProcedure(house: number, formula: number[], chart: PrashnaChart): ProcedureResult {
  const r = calculateQuestion(house, "AGAM", chart, { formulaHouses: formula });
  return {
    title: `Comparison of two options (${sumText(formula)})`,
    headline: `This cast (first option): ${sumText(formula)} = ${labelOf(r.resultFigure)} -- ${r.status === "YES" ? "Yes" : "No"}${r.sthanBali ? " (Sthan Bali)" : ""}, ${ausp(r.resultFigure)}.`,
    lines: [
      "Cast once for each option, each time asking the question about that option only, and read the same formula.",
      "Ranking: an option that gives Yes beats one that gives No; between equal answers the more auspicious result figure wins (Sthir Kundali auspiciousness); if still level, the higher classical superiority rank wins.",
    ],
    coverage: "DERIVED",
    coverageNote:
      "The notes and the books name this comparison but give no rule for it. The ranking is built from rules they do give: the Yes/No test, the Sthir auspiciousness scale, and the superiority order the notes use to break ties between DOB years (5.2.3). The books cast a second chart for a second question (notes 5.2.7 Q13, Final book p. 330).",
    session: { kind: "COMPARE", house, formula },
  };
}

// ---------------------------------------------------------------------------- figure lookups (notes Prashna Samooh rules)
export function lordOf(p: FigurePattern): string {
  return FIGURES.find((f) => f.id === idOf(p))!.lord;
}
export function colourLookup(chart: PrashnaChart): ProcedureResult {
  const p = chart[11];
  const e = LUCKY_COLOUR[idOf(p)];
  return {
    title: "Lucky colour from House 11",
    headline: `Lucky colour: ${e.text}.`,
    lines: [
      `House 11 holds ${labelOf(p)}.`,
      `Source: ${e.source}.`,
      "Notes 7.3.6 Q3: look at the figure in the 11th house of the chart.",
    ],
    coverage: "FULL",
  };
}
export function deityLookup(chart: PrashnaChart): ProcedureResult {
  const p = chart[5];
  const e = DEITY[idOf(p)];
  return {
    title: "Deity to worship (Ishta Devta) from House 5",
    headline: `Worship ${e.text}.`,
    lines: [
      `House 5 holds ${labelOf(p)}.`,
      "First continue the worship traditional in your family; this reading applies when someone still asks (notes 5.2.7 Q14, Final book p. 330).",
      `Source: ${e.source}.`,
      "The deity table in the notes and in the Final book reads House 5, not House 9.",
    ],
    coverage: "FULL",
  };
}

// ---------------------------------------------------------------------------- day and New Year (notes 5.3.6 Q8, Q9)
export function dayAndYearForecast(chart: PrashnaChart): ProcedureResult {
  const result = addFigure(chart[9], chart[1]);
  const id = idOf(result);
  const year = yearReading(id);
  const day = DAILY_TODAY[id];
  return {
    title: "Daily and New Year forecast (H9 + H1)",
    headline: `Today (cast in the morning): ${day ? day.text : "no reading in the sources for this figure."} New Year (cast on 1 January): ${year.text}`,
    lines: [
      `H9 + H1 = ${labelOf(result)} (${ausp(result)}).`,
      `Today: ${day ? day.source : DAILY_JAMAAT_GAP}.`,
      `New Year: ${YEAR_SOURCE}. Very good: Lahyan, Kabjatul Dakhil, Farha, Bayaz, Nusratul Kharij, Nusratul Dakhil, Utpatul Dakhil, Tarikh. Average: Jamaat, Ijjatma. Any other figure: not as you wish.`,
    ],
    coverage: "FULL",
    coverageNote: day ? undefined : DAILY_JAMAAT_GAP,
  };
}

function classicalMedical(q: NotesQuestion): ProcedureResult {
  return {
    title: "Mantra-water remedy and the 21-day medical rule",
    headline: "Yes: if symptoms persist beyond 21 days of the daily remedy, treat it medically; the problem is physiological, not external or spiritual.",
    lines: ["Notes (21-Day & Medical Rule): repeat daily for 21 consecutive days, at Pradosh Kaal; beyond 21 days with symptoms, seek medical treatment."],
    coverage: "FULL",
  };
}

function classicalPlacement(q: NotesQuestion, chart: PrashnaChart): ProcedureResult {
  const h = q.house;
  const p = chart[h];
  const text = NOTES_MATRIX[String(idOf(p))][String(h)];
  return {
    title: `Classical placement: ${nameOf(idOf(p))} in House ${h}`,
    headline: text,
    lines: [`House ${h} holds ${labelOf(p)} -- ${ausp(p)}.`, "Reading from the notes' master appendix (Chapter 10), figure by house."],
    coverage: "FULL",
  };
}

// ---------------------------------------------------------------------------- Direct-diagnostic question -> technique
const TECHNIQUE_FOR: Record<string, { key: string; house: number }> = {
  "3.7": { key: "H3_STUDENT_BEHAVIOR", house: 3 },
  "3.8": { key: "H3_EXAM", house: 3 },
  "3.9": { key: "H3_STUDENT_BEHAVIOR", house: 3 },
  "3.43": { key: "H3_STUDENT_BEHAVIOR", house: 3 },
  "4.5": { key: "H4_PROPERTY_DIVISION", house: 4 },
  "4.42": { key: "H4_PROPERTY_DIVISION", house: 4 },
  "4.9": { key: "H4_CROP", house: 4 },
  "4.48": { key: "H4_CROP", house: 4 },
  "4.16": { key: "H4_DEATH_MANNER", house: 4 },
  "5.3": { key: "H5_PREGNANCY", house: 5 },
  "5.4": { key: "H5_CUSTODY", house: 5 },
  "5.46": { key: "H5_CUSTODY", house: 5 },
  "6.6": { key: "H6_DELIVERY", house: 6 },
  "6.44": { key: "H6_DELIVERY", house: 6 },
  "6.7": { key: "H6_BLACK_MAGIC", house: 6 },
  "7.5": { key: "H7_LOYALTY", house: 7 },
  "7.42": { key: "H7_LOYALTY", house: 7 },
  "7.6": { key: "H7_DIRECTION", house: 7 },
  "7.7": { key: "H7_INLAWS", house: 7 },
  "7.43": { key: "H7_INLAWS", house: 7 },
  "8.3": { key: "H8_MODE", house: 8 },
  "8.4": { key: "H8_CAUSE", house: 8 },
  "8.42": { key: "H8_CAUSE", house: 8 },
  "12.1": { key: "H12_ROOT_CAUSE", house: 12 },
  "12.41": { key: "H12_ROOT_CAUSE", house: 12 },
};

/** Run the guided procedure for a question against a computed chart. Returns null when the question is a plain Yes/No. */
export function runProcedure(q: NotesQuestion, chart: PrashnaChart): ProcedureResult | null {
  if (!isGuided(q)) return null;
  const key = `${q.house}.${q.no}`;
  const rule = q.rule;

  const tech = TECHNIQUE_FOR[key];
  if (tech) {
    const r = techniqueResult(tech.key, techniqueByKey(tech.key).title, tech.house, chart);
    if (key === "8.42") {
      const id = idOf(chart[8]);
      const stress = [2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 14, 15, 16].includes(id);
      r.lines.push(id === 1 || id === 13 ? "Internal pathology (own body) is the indicated cause." : stress ? "Stress / external factors are the indicated cause rather than internal pathology." : "");
      r.lines = r.lines.filter(Boolean);
    }
    return r;
  }
  if (key === "3.41") {
    const r = calculateQuestion(3, "AGAM", chart, { method: "DIRECT" });
    return { title: "Direct H3 read", headline: `${r.status === "YES" ? "Yes" : "No"}: House 3 holds ${labelOf(r.resultFigure)}${r.sthanBali ? " (Sthan Bali)" : ""}.`, lines: ["Direct H3, no House 1 added; Agam question."], coverage: "FULL" };
  }
  if (/^5-Step/.test(rule)) return fiveStepInvestmentCheck(chart);
  if (/Direct 8-House/.test(rule)) return incomeLegitimacy(chart);
  if (/Direct H10 & H11/.test(rule)) return governmentGains(chart);
  if (/South Indian 5-House/.test(rule)) return consultantEarnings(chart);
  if (/Anatomy/.test(rule)) return witnessAnatomy(q, chart);
  if (/Inclusive Chaining/.test(rule)) return chainingResult(q, chart);
  if (/Trikona Audit/.test(rule)) return trikonaAudit(q, chart);
  if (/Mandatory Parity/.test(rule)) return parityCheck(chart);
  if (/Timing Filter/.test(rule)) return timingFilter(chart);
  if (/31-Q Index/.test(rule)) return index31(q, chart);
  if (/Horary Wealth/.test(rule)) return newbornWealth(chart);
  if (/Binary (Bracket|Elimination)/.test(rule)) return bracketStep(chart, /Elimination/.test(rule));
  if (/Planet Lord Color/.test(rule)) return colourLookup(chart);
  if (/Planet Lord Lookup/.test(rule)) return deityLookup(chart);
  if (/Trajectory/.test(rule)) return dayAndYearForecast(chart);
  if (/Classical p\. 2/.test(rule)) return classicalMedical(q);
  if (/Classical Placement/.test(rule)) return classicalPlacement(q, chart);
  if (/Comparative/.test(rule) || key === "2.3") return comparative(q, chart);
  if (key === "4.7" || key === "10.42") return relocation(chart);

  // "Nirgam / Aagam [H12+H10+H1]": scenario formula, both framings of the same combined figure.
  const bracket = formulaFromText(rule, q.question);
  if (/^Nirgam \/ Aagam/.test(rule) && bracket) {
    const n = calculateQuestion(q.house, "NIRGAM", chart, { formulaHouses: bracket });
    const a = calculateQuestion(q.house, "AGAM", chart, { formulaHouses: bracket });
    return {
      title: `Scenario ${sumText(bracket)}`,
      headline: `Nirgam reading (leaving / going abroad): ${n.status === "YES" ? "Yes" : "No"}. Aagam reading (receiving): ${a.status === "YES" ? "Yes" : "No"}.`,
      lines: [`${sumText(bracket)} = ${labelOf(n.resultFigure)}${n.sthanBali ? " (Sthan Bali)" : ""}.`, "Foreign-job questions are Nirgam (departure); the Aagam reading is shown for the arrival of the offer."],
      coverage: "FULL",
    };
  }

  // Everything left is a Line/Dot or state-pair question computed on its own formula.
  const formula = bracket ?? (key === "1.13" || key === "5.14" ? [q.house] : defaultFormula(q.house));
  return dualResult(q, chart, formula);
}

