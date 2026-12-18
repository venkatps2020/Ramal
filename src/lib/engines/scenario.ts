// The 102 multi-house scenarios of notes section 3.4. For each one this module works out:
//   * the setup (primary house, formula, method, Aagam/Nirgam framing),
//   * the primary Yes/No on the chart,
//   * the witness houses that confirm it (Sakshi 13-16: auspicious = rock-solid, inauspicious = shaky),
//   * every alternative reading named in the rule ("or Direct H1", "Direct H4 loc", "compare H10", ...), and
//   * any special procedure the rule is really about (5-step check, dream card, 1st-card romance, Prastar tuple, ...).
import { FIGURES } from "@/lib/data/figures";
import { NOTES_MATRIX } from "@/lib/data/notes-matrix";
import { NOTES_SCENARIOS } from "@/lib/data/notes-scenarios";
import { AGE_EXPECTANCY_TABLE, TROUBLESOME_YEARS_TABLE } from "@/lib/data/judgement-reference";
import { techniqueRows } from "@/lib/data/technique-tables";
import { DEFAULT_FRAMING, SCENARIO_FRAMING } from "@/lib/data/scenario-framing";
import { natureOf } from "@/lib/engines/judgement";
import { calculateQuestion } from "@/lib/engines/prediction";
import { addFigure } from "@/lib/engines/figure";
import {
  ausp,
  bracketStep,
  compareProcedure,
  dayAndYearForecast,
  deityLookup,
  consultantEarnings,
  fiveStepInvestmentCheck,
  governmentGains,
  idOf,
  incomeLegitimacy,
  index31,
  labelOf,
  newbornWealth,
  nameOf,
  quality,
  relocation,
  sumText,
  techniqueResult,
  trikonaForWitness,
  witnessConfirmation,
  type ProcedureResult,
} from "@/lib/engines/procedures";
import type { NotesScenario } from "@/lib/types/notes";
import type { AgamNirgam, FigurePattern, PrashnaChart } from "@/lib/types";

export interface ScenarioSetup {
  index: number;
  house: number;
  /** Houses added tier by tier; a single house means a Direct read. */
  formula: number[];
  method: "ADD_H1" | "DIRECT";
  type: AgamNirgam;
  /** Where the Aagam/Nirgam framing comes from. */
  typeBasis: string;
}

export interface ScenarioWitness {
  house: number;
  label: string;
  quality: "Shubh" | "Ashubh" | "Medium";
  text: string;
}

export interface ScenarioResult {
  setup: ScenarioSetup;
  rule: string;
  finalColumn: string;
  primary: { formula: number[]; resultLabel: string; status: "YES" | "NO"; sthanBali: boolean; text: string };
  witnesses: ScenarioWitness[];
  sections: ProcedureResult[];
}

const SCENARIO_COUNT = NOTES_SCENARIOS.length;
export const scenarioAt = (index: number): NotesScenario | undefined => NOTES_SCENARIOS[index];
export { SCENARIO_COUNT };

/** Agam/Nirgam framing: incoming = Agam, outgoing = Nirgam (owner rule; table in data/scenario-framing.ts). */
function typeFor(s: NotesScenario): { type: AgamNirgam; basis: string } {
  const f = SCENARIO_FRAMING[s.scenario] ?? DEFAULT_FRAMING;
  return { type: f.type, basis: f.basis };
}

/** Plain formula parsed from the rule's leading part, if it has one. */
function leadingFormula(rule: string): { houses: number[]; direct: boolean } | null {
  const sum = rule.match(/^(?:Target )?(H\d+(?:\s*\+\s*H\d+)*)\b/);
  if (sum) return { houses: [...sum[1].matchAll(/H(\d+)/g)].map((m) => Number(m[1])), direct: false };
  const d = rule.match(/^Direct H(\d+)/);
  if (d) return { houses: [Number(d[1])], direct: true };
  return null;
}

export function scenarioSetup(index: number): ScenarioSetup {
  const s = NOTES_SCENARIOS[index];
  const lead = leadingFormula(s.rule);
  const t = typeFor(s);
  let formula: number[];
  if (lead) formula = lead.houses;
  else if (/^Card #3/.test(s.rule)) formula = [3, 1]; // reported alongside the dream procedure
  else if (/5-Step/.test(s.rule)) formula = [9, 1];
  else if (/1st Card/.test(s.rule)) formula = [1];
  else if (/^Extract H14/.test(s.rule)) formula = [14];
  else formula = [s.house, 1];
  return {
    index,
    house: s.house,
    formula,
    method: formula.length === 1 ? "DIRECT" : "ADD_H1",
    type: t.type,
    typeBasis: t.basis,
  };
}

function witnessHouses(text: string): number[] {
  return [...new Set([...text.matchAll(/(?:House\s+|H)(\d+)/g)].map((m) => Number(m[1])))].filter((h) => h >= 13 && h <= 16);
}

const GENDER = (id: number) => FIGURES.find((f) => f.id === id)!.gender;
const DIRECTION = (id: number) => FIGURES.find((f) => f.id === id)!.direction;

function directRead(chart: PrashnaChart, h: number, type: AgamNirgam): ProcedureResult {
  const r = calculateQuestion(h, type, chart, { method: "DIRECT" });
  const cell = NOTES_MATRIX[String(idOf(chart[h]))][String(h)];
  return {
    title: `Direct read of House ${h}`,
    headline: `${r.status === "YES" ? "Yes" : "No"}: House ${h} holds ${labelOf(r.resultFigure)}${r.sthanBali ? " (Sthan Bali)" : ""} (${ausp(r.resultFigure)}).`,
    lines: [`Classical placement (notes Chapter 10): ${cell}`],
    coverage: "FULL",
  };
}

function compareWith(chart: PrashnaChart, a: number, b: number): ProcedureResult {
  if ((a === 4 && b === 10) || (a === 10 && b === 4)) return relocation(chart);
  const qa = quality(chart[a]);
  const qb = quality(chart[b]);
  return {
    title: `Compare House ${a} with House ${b}`,
    headline: `House ${a}: ${ausp(chart[a])}; House ${b}: ${ausp(chart[b])}.`,
    lines: [`H${a} = ${labelOf(chart[a])} (${qa}); H${b} = ${labelOf(chart[b])} (${qb}).`, "Read both houses and weigh them against each other."],
    coverage: "PARTIAL",
    coverageNote: "The notes name the comparison but give no verdict table for this pair.",
  };
}

function lifespan(chart: PrashnaChart): ProcedureResult {
  const merged = addFigure(chart[1], chart[4]);
  const nature = natureOf(merged);
  const row = nature ? AGE_EXPECTANCY_TABLE[`${nature}:${quality(merged) === "Shubh" ? "shubh" : "ashubh"}`] : undefined;
  const ages = TROUBLESOME_YEARS_TABLE[idOf(chart[1])];
  return {
    title: "Total lifespan & vulnerable years",
    headline: row ? `Life expectancy ${row.age}, health ${row.health}.` : "Life expectancy: the source table covers only shubh/ashubh figures; this one is moderate.",
    lines: [
      `H1 + H4 = ${labelOf(merged)} (${ausp(merged)}), nature ${nature ?? "?"}.`,
      ages ? `Troublesome years for the figure in House 1 (${labelOf(chart[1])}): ${ages.join(", ")}.` : "No troublesome-years list for this figure.",
    ],
    coverage: "FULL",
  };
}

function newbornLongevity(chart: PrashnaChart): ProcedureResult {
  const r = addFigure(chart[5], chart[7]);
  const ql = quality(r);
  return {
    title: "Longevity of a sick / low-weight newborn (H5 + H7)",
    headline: ql === "Shubh" ? "Auspicious: long life." : ql === "Ashubh" ? "Inauspicious: short life or poor medical fitness." : "Medium: moderate lifespan.",
    lines: [`H5 + H7 = ${labelOf(r)} (${ausp(r)}).`, "The notes advise NOT to disclose negative results."],
    coverage: "FULL",
  };
}

function dream(chart: PrashnaChart): ProcedureResult {
  // Step 1: the FIXED Sthir card #3 + House 1; Step 2: that + the drawn House 3.
  const fixed3 = FIGURES.find((f) => f.id === 3)!.pattern as FigurePattern;
  const x = addFigure(fixed3, chart[1]);
  const final = addFigure(x, chart[3]);
  const rows = techniqueRows("H3_DREAM", idOf(final));
  return {
    title: "Dream interpretation (Fixed Card #3 + H1 + H3)",
    headline: rows.map((r) => r.text).join(" / ") || "No reading listed for this figure.",
    lines: [
      `Step 1: fixed Card #3 (${nameOf(3)}) + H1 (${labelOf(chart[1])}) = ${labelOf(x)}.`,
      `Step 2: that + drawn H3 (${labelOf(chart[3])}) = ${labelOf(final)} (${ausp(final)}).`,
      "Remedies (notes 7.1): bad dream, wake at once, wash hands and feet, recite the Swapneshwari mantra or pray to your deity, go back to sleep, and tell the dream to as many people as possible in the morning. Good dream, wake at once, do not sleep again, tell no one.",
    ],
    coverage: "FULL",
  };
}

function romantic(chart: PrashnaChart): ProcedureResult {
  const rows = techniqueRows("ROMANTIC_FIRST_CARD", idOf(chart[1]));
  return {
    title: "Romantic feelings (the 1st card drawn)",
    headline: rows.map((r) => r.text).join(" / "),
    lines: [`1st card (House 1) = ${labelOf(chart[1])} (${ausp(chart[1])}), read alone.`],
    coverage: "FULL",
  };
}

/** Extra sections named by the parenthetical in the rule, e.g. "(or Direct H1)", "(Direct H4 loc)", "(compare H10)". */
function sectionsFromRule(s: NotesScenario, chart: PrashnaChart, type: AgamNirgam): ProcedureResult[] {
  const out: ProcedureResult[] = [];
  const paren = s.rule.match(/\(([^)]*)\)/)?.[1] ?? "";
  if (!paren) return out;
  const or = paren.match(/or Direct H(\d+)/);
  if (or) out.push(directRead(chart, Number(or[1]), type));
  const tag = paren.match(/Direct H(\d+) (loc|dir|speed|gender)/);
  if (tag) {
    const h = Number(tag[1]);
    const id = idOf(chart[h]);
    if (tag[2] === "loc") out.push(techniqueResult("H4_LOST_ITEM", "Location of the item (Direct H4)", 4, chart));
    else if (tag[2] === "speed") out.push(techniqueResult("H6_RECOVERY", "Speed and certainty of recovery (Direct H6)", 6, chart));
    else if (tag[2] === "dir")
      out.push({
        title: `Direction (Direct H${h})`,
        headline: `Direction of ${labelOf(chart[h])}: ${DIRECTION(id)}.`,
        lines: [`Direction taken from the Sthir Kundali attribute of the figure in House ${h}.`],
        coverage: "PARTIAL",
        coverageNote: "The notes give each figure a direction but no separate rule for reading a missing person's direction.",
      });
    else
      out.push({
        title: "Gender of the thief (Direct H7)",
        headline: `${labelOf(chart[7])}: ${GENDER(id)}.`,
        lines: ["Gender taken from the Sthir Kundali attribute of the figure in House 7."],
        coverage: "PARTIAL",
        coverageNote: "The notes name 'Direct H7 gender' without a rule; the figure's own gender attribute is reported.",
      });
  }
  const cmp = paren.match(/compare H(\d+)/);
  if (cmp) out.push(compareWith(chart, s.house, Number(cmp[1])));
  if (/seats\/runs in H5/.test(paren)) out.push(bracketStep(chart));
  if (/Lo Shu/.test(paren))
    out.push({
      title: "Lo Shu cross-check (needs the date of birth)",
      headline: "If 5, 7 and 3 are all missing from the querent's Lo Shu grid, advise against politics.",
      lines: ["The Lo Shu grid is built from the date of birth, which this chart does not hold; check it separately."],
      coverage: "PARTIAL",
      coverageNote: "Needs the querent's date of birth.",
    });
  if (/promo H10 & H11/.test(paren)) out.push(governmentGains(chart));
  if (/Direct 8\/5\/3-H/.test(paren)) {
    out.push(incomeLegitimacy(chart), consultantEarnings(chart));
    const dest = [1, 5, 11].map((h) => ({ h, good: quality(chart[h]) === "Shubh" }));
    const n = dest.filter((d) => d.good).length;
    out.push({
      title: "Is destiny supporting you? (H1, H5, H11)",
      headline: n === 3 ? "All three are auspicious: destiny is actively supporting you." : `${n} of 3 are auspicious: destiny support is not fully confirmed.`,
      lines: dest.map((d) => `H${d.h}: ${labelOf(chart[d.h])} -- ${ausp(chart[d.h])}`),
      coverage: "PARTIAL",
      coverageNote: "The notes confirm destiny only when all three are auspicious.",
    });
  }
  if (/neighbor spouse H9/.test(paren)) {
    const r = calculateQuestion(9, type, chart, { formulaHouses: [9, 1] });
    out.push({
      title: "Neighbour's / friend's spouse (3 + 7 - 1 = 9)",
      headline: `H9 + H1 = ${labelOf(r.resultFigure)}: ${r.status === "YES" ? "Yes" : "No"}.`,
      lines: ["Chain: neighbour/friend at House 3, spouse is +7 counting the start, which is House 9; House 1 is added at the end."],
      coverage: "FULL",
    });
  }
  return out;
}

/** The procedure the scenario is really about, chosen by its wording and rule. */
function specialSections(s: NotesScenario, chart: PrashnaChart): ProcedureResult[] {
  const name = s.scenario;
  const rule = s.rule;
  const out: ProcedureResult[] = [];
  if (/^5-Step/.test(rule)) out.push(fiveStepInvestmentCheck(chart));
  if (/^Card #3/.test(rule)) out.push(dream(chart));
  if (/1st Card/.test(rule)) out.push(romantic(chart));
  if (/^Extract H14/.test(rule)) out.push(index31({ house: 14 }, chart));
  if (/Binary Split/.test(rule)) out.push(bracketStep(chart, true));
  if (/auspicious day\/New Year/i.test(name)) out.push(dayAndYearForecast(chart));
  if (/^Ishta Devta/i.test(name)) out.push(deityLookup(chart));
  if (/offer comparison/i.test(name)) out.push(compareProcedure(s.house, [10, 1], chart));
  if (/Child custody/i.test(name)) out.push(techniqueResult("H5_CUSTODY", "Child custody (Direct H5)", 5, chart));
  if (/Conception, pregnancy/i.test(name)) out.push(techniqueResult("H5_PREGNANCY", "Pregnancy (Direct H5)", 5, chart));
  if (/Normal delivery/i.test(name)) out.push(techniqueResult("H6_DELIVERY", "Delivery type (Direct H6)", 6, chart));
  if (/Spouse loyalty, origin direction/i.test(name)) {
    out.push(
      techniqueResult("H7_LOYALTY", "Spouse loyalty (Direct H7)", 7, chart),
      techniqueResult("H7_DIRECTION", "Partner's direction (Direct H7)", 7, chart),
      techniqueResult("H7_INLAWS", "In-laws (Direct H7)", 7, chart)
    );
  }
  if (/Mode & exact cause/i.test(name)) out.push(techniqueResult("H8_MODE", "Mode of passing (Direct H8)", 8, chart), techniqueResult("H8_CAUSE", "Exact cause (Direct H8)", 8, chart));
  if (/Root cause blocking/i.test(name)) out.push(techniqueResult("H12_ROOT_CAUSE", "Root cause (Direct H12)", 12, chart));
  if (/Student stream/i.test(name)) out.push(techniqueResult("H3_STUDENT_BEHAVIOR", "Student behaviour & stream (Direct H3)", 3, chart), techniqueResult("H3_EXAM", "Examination performance (Direct H3)", 3, chart));
  if (/Fairness & outcome in ancestral/i.test(name)) out.push(techniqueResult("H4_PROPERTY_DIVISION", "Property division (Direct H4)", 4, chart));
  if (/misplaced object/i.test(name)) out.push(techniqueResult("H4_LOST_ITEM", "Location of the object (Direct H4)", 4, chart));
  if (/Heart, lungs|Underground water/i.test(name)) out.push(techniqueResult(/Underground/.test(name) ? "H4_CROP" : "H4_DEATH_MANNER", /Underground/.test(name) ? "Crop yield (Direct H4)" : "Manner & place of death (Direct H4)", 4, chart));
  if (/Final phase of life/i.test(name)) out.push(techniqueResult("H4_DEATH_MANNER", "Manner & place of the final phase (H4)", 4, chart));
  if (/Total lifespan/i.test(name)) out.push(lifespan(chart));
  if (/Newborn baby longevity/i.test(name)) out.push(newbornLongevity(chart));
  if (/Newborn baby future wealth/i.test(name)) out.push(newbornWealth(chart));
  if (/Black magic/i.test(name)) out.push(techniqueResult("H6_BLACK_MAGIC", "Black magic (Direct H6)", 6, chart));
  if (/Full .* alignment audit/i.test(name)) out.push(trikonaForWitness(s.house, chart));
  if (/trikona strength|mirror confirmation|judge & parity|future outcome & peace/i.test(name)) {
    const supports: Record<number, number[]> = { 13: [1, 5, 9], 14: [2, 6, 10], 15: [3, 7, 11], 16: [4, 8, 12] };
    const hs = supports[s.house];
    out.push({
      title: `Houses confirmed by witness House ${s.house}`,
      headline: `House ${s.house} holds ${labelOf(chart[s.house])} -- ${witnessConfirmation(chart, s.house).text}.`,
      lines: hs.map((h) => `H${h}: ${labelOf(chart[h])} -- ${ausp(chart[h])}`),
      coverage: "FULL",
    });
  }
  return out;
}

export function runScenario(index: number, chart: PrashnaChart, override?: { type?: AgamNirgam }): ScenarioResult {
  const s = NOTES_SCENARIOS[index];
  const setup = scenarioSetup(index);
  const type = override?.type ?? setup.type;
  const r = calculateQuestion(setup.house, type, chart, { formulaHouses: setup.formula });
  const witnesses: ScenarioWitness[] = witnessHouses(s.witness).map((w) => ({
    house: w,
    label: labelOf(chart[w]),
    ...witnessConfirmation(chart, w),
  }));
  const framing = SCENARIO_FRAMING[s.scenario];
  const sections = [...specialSections(s, chart), ...sectionsFromRule(s, chart, type)];
  if (framing?.other && setup.formula.length > 0) {
    const otherType: AgamNirgam = type === "AGAM" ? "NIRGAM" : "AGAM";
    const o = calculateQuestion(setup.house, otherType, chart, { formulaHouses: setup.formula });
    sections.push({
      title: `Other direction: ${framing.other}`,
      headline: `${o.status === "YES" ? "Yes" : "No"}: ${sumText(setup.formula)} = ${labelOf(o.resultFigure)} read as ${otherType === "AGAM" ? "Agam (incoming)" : "Nirgam (outgoing)"}${o.sthanBali ? " (Sthan Bali)" : ""}.`,
      lines: ["This scenario covers both directions; pick the reading that matches how the question is framed (notes 2.2.2)."],
      coverage: "FULL",
    });
  }
  return {
    setup,
    rule: s.rule,
    finalColumn: s.final,
    primary: {
      formula: setup.formula,
      resultLabel: labelOf(r.resultFigure),
      status: r.status,
      sthanBali: r.sthanBali,
      text: `${sumText(setup.formula)} = ${labelOf(r.resultFigure)} (${ausp(r.resultFigure)}); ${type === "AGAM" ? "Agam" : "Nirgam"} question${r.sthanBali ? ", Sthan Bali" : ""}.`,
    },
    witnesses,
    sections,
  };
}

export function scenarioLabel(index: number): string {
  const s = NOTES_SCENARIOS[index];
  return `House ${s.house}: ${s.scenario}`;
}

