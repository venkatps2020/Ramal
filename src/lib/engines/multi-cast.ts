// Multi-cast procedures: questions that need one fresh Prashna Kundali per option or per step.
//
//   compareOptions -- choosing between options (notes H2.3, H2.45, H10.3). One cast per option, each read on the
//                     question's own formula. The sources give no comparison rule, so the ranking is derived from rules
//                     they do give: the Yes/No result first, then the result figure's Sthir auspiciousness, then the
//                     classical superiority rank (notes 5.2.3 uses that order to break ties between DOB years).
//   bracketSession -- numeric bracketing (notes 5.2.3 item 2: election seats, price targets, cricket scores). Each
//                     threshold is a new Direct H5 question; Line on top = Yes. The bracket closes when Yes turns to No.
//   dobSession     -- unknown date of birth (notes 5.2.3 item 3): year +/- 2 tested one by one with ties broken by
//                     superiority, then binary splits of the month and of the date.
//
// Casting a new chart for a follow-up question is the books' own practice: notes 5.2.7 Q13 and Final book p. 330 ("cast
// a second Question Chart"). Notes 2.3's golden rule forbids re-casting the SAME question; each cast here answers a
// different question (another option, another threshold, another half).
import { FIGURES } from "@/lib/data/figures";
import { GRADE_ORDER, SUPERIORITY_RANK } from "@/lib/data/book-lookups";
import { buildPrashnaKundali } from "@/lib/engines/kundali";
import { calculateQuestion } from "@/lib/engines/prediction";
import { banReasons, banSentence } from "@/lib/engines/ban";
import { patternToFigureId, type FourIds } from "@/lib/engines/casting";
import type { FigurePattern, PrashnaChart } from "@/lib/types";

const figureName = (id: number) => FIGURES.find((f) => f.id === id)!.sourceName;
const grade = (id: number) => FIGURES.find((f) => f.id === id)!.auspiciousness;
const gradeIndex = (id: number) => {
  const i = (GRADE_ORDER as readonly string[]).indexOf(grade(id));
  return i < 0 ? GRADE_ORDER.length : i;
};
export const figureLabel = (id: number) => `${figureName(id)} (#${id})`;

/** A cast that cannot be read (Amavasya / Purnima ban, or the three-identical calculation error in House 15). */
export function unreadableReason(ids: FourIds): string | null {
  const k = buildPrashnaKundali(ids);
  if (k.status === "CALCULATION_ERROR") return "House 15 holds three identical symbols (calculation error); cast again.";
  const bans = banReasons(k.chart);
  if (bans.length) return `${bans.map(banSentence).join(" ")} Do not read this cast; cast again.`;
  return null;
}

/** Sort key shared by comparisons and DOB tie-breaks: lower is better. */
function superiorityKey(id: number): [number, number] {
  return [gradeIndex(id), SUPERIORITY_RANK[id]];
}
function cmpKeys(a: number[], b: number[]): number {
  for (let i = 0; i < a.length; i++) if (a[i] !== b[i]) return a[i] - b[i];
  return 0;
}

// ---------------------------------------------------------------------------- comparison
export interface ComparisonInput {
  label: string;
  ids: FourIds;
}
export interface ComparisonRow {
  label: string;
  ids: FourIds;
  unreadable: string | null;
  resultId: number | null;
  status: "YES" | "NO" | null;
  sthanBali: boolean;
  grade: string | null;
  rank: number | null;
}
export interface ComparisonResult {
  rows: ComparisonRow[];
  /** Indices of the readable rows, best first. */
  order: number[];
  /** Indices tied for first place (length > 1 means no winner). */
  leaders: number[];
  headline: string;
  lines: string[];
}

export function compareOptions(house: number, formula: number[], options: ComparisonInput[]): ComparisonResult {
  const rows: ComparisonRow[] = options.map((o) => {
    const unreadable = unreadableReason(o.ids);
    if (unreadable) return { label: o.label, ids: o.ids, unreadable, resultId: null, status: null, sthanBali: false, grade: null, rank: null };
    const chart = buildPrashnaKundali(o.ids).chart;
    const r = calculateQuestion(house, "AGAM", chart, { formulaHouses: formula });
    const id = patternToFigureId(r.resultFigure);
    return { label: o.label, ids: o.ids, unreadable: null, resultId: id, status: r.status, sthanBali: r.sthanBali, grade: grade(id), rank: SUPERIORITY_RANK[id] };
  });
  const key = (r: ComparisonRow) => [r.status === "YES" ? 0 : 1, ...superiorityKey(r.resultId!)];
  const order = rows
    .map((r, i) => ({ r, i }))
    .filter(({ r }) => !r.unreadable)
    .sort((a, b) => cmpKeys(key(a.r), key(b.r)) || a.i - b.i)
    .map(({ i }) => i);
  const leaders = order.filter((i) => cmpKeys(key(rows[i]), key(rows[order[0]])) === 0);
  const formulaText = formula.map((h) => `H${h}`).join(" + ");
  const lines = rows.map((r) =>
    r.unreadable
      ? `${r.label}: not readable. ${r.unreadable}`
      : `${r.label}: ${formulaText} = ${figureLabel(r.resultId!)} -- ${r.status === "YES" ? "Yes" : "No"}${r.sthanBali ? " (Sthan Bali)" : ""}; ${r.grade}; superiority rank ${r.rank}.`
  );
  let headline: string;
  const readable = order.length;
  if (readable < 2) headline = "Cast once for each option; at least two readable casts are needed to compare.";
  else if (leaders.length > 1)
    headline = `${leaders.map((i) => rows[i].label).join(" and ")} are level: same answer, same auspiciousness and same superiority rank.`;
  else {
    const best = rows[leaders[0]];
    const second = rows[order[1]];
    const why =
      best.status !== second.status
        ? `it gives Yes and ${second.label} gives No`
        : gradeIndex(best.resultId!) !== gradeIndex(second.resultId!)
          ? `both give ${best.status === "YES" ? "Yes" : "No"}, and its figure is ${best.grade!.toLowerCase()} against ${second.grade!.toLowerCase()}`
          : `both give ${best.status === "YES" ? "Yes" : "No"} with equally auspicious figures, and its figure ranks higher (rank ${best.rank} against ${second.rank})`;
    headline = `${best.label} is the better option: ${why}.${best.status === "NO" ? " Note that no option gives a Yes." : ""}`;
  }
  return { rows, order, leaders, headline, lines };
}

// ---------------------------------------------------------------------------- numeric bracketing
export interface BracketStepInput {
  value: number;
  ids: FourIds;
}
export interface BracketStepRow {
  value: number;
  ids: FourIds;
  unreadable: string | null;
  h5Id: number | null;
  yes: boolean | null;
}
export interface BracketResult {
  rows: BracketStepRow[];
  /** Highest value answered Yes (reached). */
  reached: number | null;
  /** Lowest value answered No (not reached). */
  notReached: number | null;
  contradiction: string | null;
  done: boolean;
  next: number | null;
  headline: string;
}

/** Direct H5 read of one cast: Line on top = Yes (notes 5.2.3: House 5 is never +1). */
export function directH5(chart: PrashnaChart): { id: number; yes: boolean; pattern: FigurePattern } {
  const p = chart[5];
  return { id: patternToFigureId(p), yes: p[0] === "-", pattern: p };
}

function roundTo(x: number, resolution: number): number {
  const r = Math.round(x / resolution) * resolution;
  return Number(r.toFixed(10));
}

/**
 * `step` is the first jump when only one side is known (the notes' example: No at 250, test 240). `resolution` is the
 * smallest difference that matters (1 seat, 1 run, 0.5 rupee...). The bracket is closed when the lowest No is within
 * one resolution of the highest Yes.
 */
export function bracketSession(steps: BracketStepInput[], opts: { step: number; resolution: number }): BracketResult {
  const rows: BracketStepRow[] = steps.map((s) => {
    const unreadable = unreadableReason(s.ids);
    if (unreadable) return { value: s.value, ids: s.ids, unreadable, h5Id: null, yes: null };
    const d = directH5(buildPrashnaKundali(s.ids).chart);
    return { value: s.value, ids: s.ids, unreadable: null, h5Id: d.id, yes: d.yes };
  });
  const yesVals = rows.filter((r) => r.yes === true).map((r) => r.value);
  const noVals = rows.filter((r) => r.yes === false).map((r) => r.value);
  const reached = yesVals.length ? Math.max(...yesVals) : null;
  const notReached = noVals.length ? Math.min(...noVals) : null;
  const res = Math.max(opts.resolution, Number.EPSILON);
  let contradiction: string | null = null;
  if (reached !== null && notReached !== null && reached >= notReached)
    contradiction = `The answers conflict: ${reached} was answered Yes but ${notReached} was answered No. Re-check the casts before going on.`;
  let done = false;
  let next: number | null = null;
  let headline: string;
  if (rows.length === 0) headline = "Ask the first value (for example the average of the exit polls or the expected figure) and record its cast.";
  else if (contradiction) headline = contradiction;
  else if (reached !== null && notReached !== null) {
    if (notReached - reached <= res + 1e-9) {
      done = true;
      headline = `Bracket closed: ${reached} is reached and ${notReached} is not. The predicted value is ${reached}.`;
    } else {
      next = roundTo((reached + notReached) / 2, res);
      if (next <= reached) next = roundTo(reached + res, res);
      if (next >= notReached) next = roundTo(notReached - res, res);
      headline = `Between ${reached} (Yes) and ${notReached} (No). Ask next: ${next}.`;
    }
  } else if (reached !== null) {
    next = roundTo(reached + opts.step, res);
    headline = `${reached} is reached (Line = Yes). Test a higher value next: ${next}.`;
  } else if (notReached !== null) {
    next = roundTo(notReached - opts.step, res);
    headline = `${notReached} is not reached (Dot = No). Test a lower value next: ${next}.`;
  } else {
    next = rows[rows.length - 1].value;
    headline = `No readable cast yet; cast again for ${next}.`;
  }
  return { rows, reached, notReached, contradiction, done, next, headline };
}

// ---------------------------------------------------------------------------- unknown date of birth
export const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

export interface DobCast {
  ids: FourIds;
}
export interface DobQuestionRow {
  stage: "YEAR" | "MONTH" | "DATE";
  /** What was asked, in words. */
  question: string;
  /** Candidates the question covers (years, month numbers 1-12, or dates). */
  covers: number[];
  ids: FourIds;
  unreadable: string | null;
  h5Id: number | null;
  yes: boolean | null;
}
export interface DobResult {
  rows: DobQuestionRow[];
  stage: "YEAR" | "MONTH" | "DATE" | "DONE" | "FAILED";
  year: number | null;
  month: number | null;
  date: number | null;
  /** The next question to cast for (null when done or failed). */
  nextQuestion: { stage: "YEAR" | "MONTH" | "DATE"; question: string; covers: number[] } | null;
  headline: string;
  lines: string[];
}

function daysIn(year: number | null, month: number): number {
  return new Date(year ?? 2000, month, 0).getDate(); // year 2000 is a leap year: Feb = 29 when the year is unknown
}
/** Binary split: more than 3 candidates -> ask about the first floor(n/2) (12 -> 6, 6 -> 3, 31 -> 15, 16 -> 8); 3 or fewer -> ask one at a time. */
function splitQuestion(stage: "MONTH" | "DATE", cands: number[], monthYear?: string): { question: string; covers: number[] } {
  const covers = cands.length > 3 ? cands.slice(0, Math.floor(cands.length / 2)) : [cands[0]];
  const a = covers[0];
  const b = covers[covers.length - 1];
  let question: string;
  if (stage === "MONTH")
    question = covers.length === 1 ? `Was the querent born in ${MONTHS[a - 1]}?` : `Was the querent born between ${MONTHS[a - 1]} and ${MONTHS[b - 1]}?`;
  else question = covers.length === 1 ? `Was the querent born on ${a} ${monthYear}?` : `Was the querent born between ${a} and ${b} ${monthYear}?`;
  return { question, covers };
}

/**
 * Drives the notes' DOB elimination. `casts` are the casts recorded so far, in order; each answers the question the
 * session asked at that point. Step 1 tests each year of tentative +/- 2 (one cast per year, nearest first); if more
 * than one year gives Yes, the one whose House 5 figure is superior wins (auspiciousness, then rank: in the notes'
 * example Bayaz #9 beats Humra #8 and Ijjatma #15). Steps 2 and 3 halve the months and the dates.
 */
export function dobSession(tentativeYear: number, casts: DobCast[]): DobResult {
  const years = [0, -1, 1, -2, 2].map((d) => tentativeYear + d);
  const rows: DobQuestionRow[] = [];
  const lines: string[] = [];
  let ci = 0;
  let year: number | null = null;
  let month: number | null = null;
  let date: number | null = null;
  const take = (stage: DobQuestionRow["stage"], question: string, covers: number[]): DobQuestionRow | null => {
    while (ci < casts.length) {
      const ids = casts[ci++].ids;
      const unreadable = unreadableReason(ids);
      if (unreadable) {
        rows.push({ stage, question, covers, ids, unreadable, h5Id: null, yes: null });
        continue; // same question again with the next cast
      }
      const d = directH5(buildPrashnaKundali(ids).chart);
      const row = { stage, question, covers, ids, unreadable: null, h5Id: d.id, yes: d.yes };
      rows.push(row);
      return row;
    }
    return null;
  };
  const pending = (stage: DobQuestionRow["stage"], question: string, covers: number[], headline: string): DobResult => ({
    rows,
    stage,
    year,
    month,
    date,
    nextQuestion: { stage, question, covers },
    headline,
    lines,
  });

  // Step 1: years.
  const yesYears: Array<{ year: number; id: number }> = [];
  for (const y of years) {
    const question = `Was the querent born in ${y}?`;
    const r = take("YEAR", question, [y]);
    if (!r) return pending("YEAR", question, [y], `Step 1 (year ${years[3]} to ${years[4]}): cast for "${question}"`);
    if (r.yes) yesYears.push({ year: y, id: r.h5Id! });
  }
  if (yesYears.length === 0)
    return { rows, stage: "FAILED", year, month, date, nextQuestion: null, headline: `No year from ${years[3]} to ${years[4]} gave Yes. Re-check the tentative year and start again.`, lines };
  yesYears.sort((a, b) => cmpKeys(superiorityKey(a.id), superiorityKey(b.id)) || a.year - b.year);
  year = yesYears[0].year;
  if (yesYears.length > 1) {
    const tied = yesYears.filter((y) => cmpKeys(superiorityKey(y.id), superiorityKey(yesYears[0].id)) === 0);
    lines.push(
      `Years with Yes: ${yesYears.map((y) => `${y.year} (${figureLabel(y.id)}, ${grade(y.id)}, rank ${SUPERIORITY_RANK[y.id]})`).join("; ")}. ` +
        (tied.length > 1
          ? `${tied.map((t) => t.year).join(" and ")} are level on auspiciousness and rank; the year nearest the tentative year (${year}) is taken.`
          : `${year} has the superior figure.`)
    );
  }
  lines.push(`Year: ${year}.`);

  // Step 2: month.
  let cands = Array.from({ length: 12 }, (_, i) => i + 1);
  while (cands.length > 1) {
    const { question, covers } = splitQuestion("MONTH", cands);
    const r = take("MONTH", question, covers);
    if (!r) return pending("MONTH", question, covers, `Step 2 (month): cast for "${question}"`);
    cands = r.yes ? covers : cands.filter((c) => !covers.includes(c));
  }
  month = cands[0];
  lines.push(`Month: ${MONTHS[month - 1]}.`);

  // Step 3: date.
  const monthYear = `${MONTHS[month - 1]} ${year}`;
  cands = Array.from({ length: daysIn(year, month) }, (_, i) => i + 1);
  while (cands.length > 1) {
    const { question, covers } = splitQuestion("DATE", cands, monthYear);
    const r = take("DATE", question, covers);
    if (!r) return pending("DATE", question, covers, `Step 3 (date): cast for "${question}"`);
    cands = r.yes ? covers : cands.filter((c) => !covers.includes(c));
  }
  date = cands[0];
  lines.push(`Date: ${date}.`);
  return {
    rows,
    stage: "DONE",
    year,
    month,
    date,
    nextQuestion: null,
    headline: `Date of birth found: ${date} ${monthYear}. Cross-check it against past life events (notes step 4, numerology personal years).`,
    lines,
  };
}
