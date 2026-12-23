// Plain-language explanations of every calculated value shown on New Prediction: how each Mother Figure was cast,
// how each of the 16 places was built, how the result figure was added up, why the answer is Yes or No, how the
// timing and quick duration were reached, and how the Prastar was found. Pure functions; the UI only renders them.
import { FIGURES } from "@/lib/data/figures";
import { TIMING_BLOCKS } from "@/lib/data/timings";
import { CIRCLE_DIVISORS } from "@/lib/engines/casting";
import { addFigure } from "@/lib/engines/figure";
import type { AgamNirgam, FigurePattern, PrashnaChart, PredictionResult, QuickDurationResult, TimingResult } from "@/lib/types";

const TIERS = ["Fire", "Air", "Water", "Earth"] as const;
const fig = (id: number) => FIGURES.find((f) => f.id === id)!;
const pat = (p: FigurePattern) => p.join(" ");
const sym = (s: string) => (s === "0" ? "Bindu (0)" : "Rekha (-)");

/** "Qabz-ul-Dakhil (#2, - 0 - 0)" */
export function figureText(p: FigurePattern): string {
  const f = FIGURES.find((x) => x.pattern.join("") === p.join(""));
  return f ? `${f.sourceName} (#${f.id}, ${pat(p)})` : pat(p);
}

/** Tier-by-tier addition of two figures: same symbols give Rekha, different symbols give Bindu. */
export function explainAddition(a: FigurePattern, b: FigurePattern, aLabel: string, bLabel: string): string[] {
  const r = addFigure(a, b);
  const rows = TIERS.map(
    (t, i) => `${t}: ${aLabel} ${a[i]} + ${bLabel} ${b[i]} -> ${a[i] === b[i] ? "same, so Rekha (-)" : "different, so Bindu (0)"}`
  );
  return [...rows, `Result: ${figureText(r)}.`];
}

// ---------------------------------------------------------------------------- casting
export function explainNumberCast(n: number): string {
  const r = n % 16;
  const id = r === 0 ? 16 : r;
  return r === 0
    ? `${n} ÷ 16 leaves remainder 0, and an exact multiple of 16 is Card 16 -> #16 ${fig(16).sourceName}.`
    : `${n} ÷ 16 = ${Math.floor(n / 16)} remainder ${r} -> Card ${id} (${fig(id).sourceName}).`;
}

export function explainDigitCast(four: number[]): string {
  const symbols = four.map((n) => (Math.abs(Math.trunc(n)) % 2 === 1 ? "0" : "-"));
  const parts = four.map((n, i) => `${TIERS[i]} ${n} ends in ${Math.abs(Math.trunc(n)) % 10} (${Math.abs(Math.trunc(n)) % 2 === 1 ? "odd, Bindu" : "even, Rekha"})`);
  const f = FIGURES.find((x) => x.pattern.join("") === symbols.join(""))!;
  return `${parts.join("; ")} -> ${symbols.join(" ")} = #${f.id} ${f.sourceName}.`;
}

export function explainCircleCast(count: number, circle: number): string {
  const d = CIRCLE_DIVISORS[circle];
  const r = count % d;
  const v = r + 7;
  const id = v > 16 ? v - 16 : v;
  return `${count} zeros ÷ ${d} leaves remainder ${r}; ${r} + 7 = ${v}${v > 16 ? `, minus 16 = ${id}` : ""} -> #${id} ${fig(id).sourceName}.`;
}

export function explainDiceShakal(id: number): string {
  const f = fig(id);
  const parts = f.pattern.map((s, i) => `${TIERS[i]} ${s === "0" ? "1 dot (Bindu)" : "2 dots (Rekha)"}`);
  return `${parts.join(", ")} -> ${pat(f.pattern)}, which is #${f.id} ${f.sourceName} in the Sthir Kundali.`;
}

/** One line per method for the "Shakals cast" strip. */
export function explainCastCard(method: "CARDS" | "DICE" | "NUMBERS" | "DIGITS" | "CIRCLES", id: number): string {
  const f = fig(id);
  if (method === "DICE") return explainDiceShakal(id);
  if (method === "CARDS") return `Card ${id} chosen; in the Sthir Kundali card ${id} is ${f.sourceName}, pattern ${pat(f.pattern)} (Fire, Air, Water, Earth).`;
  return `Shakal #${id} ${f.sourceName}, pattern ${pat(f.pattern)} (Fire, Air, Water, Earth); see the working in step 2.`;
}

/** Working for the arithmetic casting methods, one line per Mother Figure. */
export function explainNumberMethod(mode: "NUMBERS" | "DIGITS" | "CIRCLES", nums: number[]): string[] {
  if (mode === "NUMBERS") return nums.slice(0, 4).map((n, i) => `Card ${i + 1}: ${explainNumberCast(n)}`);
  if (mode === "CIRCLES") return nums.slice(0, 4).map((n, i) => `Circle ${i + 1}: ${explainCircleCast(n, i)}`);
  return [0, 1, 2, 3].map((h) => `Card ${h + 1}: ${explainDigitCast(nums.slice(h * 4, h * 4 + 4))}`);
}

// ---------------------------------------------------------------------------- the 16 places
const SUM_RULE: Record<number, [number, number]> = { 9: [1, 2], 10: [3, 4], 11: [5, 6], 12: [7, 8], 13: [9, 10], 14: [11, 12], 15: [13, 14], 16: [15, 1] };

export interface PlaceExplanation {
  place: number;
  figure: string;
  how: string;
  detail: string[];
}

const INQILAB_FROM: Record<number, string> = { 1: "H13 + H1", 2: "H14 + H4", 3: "H15 + H7", 4: "H16 + H10" };

export function explainChart(chart: PrashnaChart, motherIds: [number, number, number, number], inqilab = false): PlaceExplanation[] {
  const out: PlaceExplanation[] = [];
  for (let p = 1; p <= 4; p++) {
    out.push({
      place: p,
      figure: figureText(chart[p]),
      how: inqilab
        ? `New Mother Figure ${p} from Inqilab: ${INQILAB_FROM[p]} of the original chart (Shakal #${motherIds[p - 1]}).`
        : `Mother Figure ${p} as cast (Card ${motherIds[p - 1]}).`,
      detail: [],
    });
  }
  for (let p = 5; p <= 8; p++) {
    const t = p - 5;
    const read = [1, 2, 3, 4].map((m) => `H${m} ${TIERS[t]} ${chart[m][t]}`);
    out.push({
      place: p,
      figure: figureText(chart[p]),
      how: `Transpose: the ${TIERS[t]} row of Mothers 1 to 4, read in order, becomes this figure top to bottom.`,
      detail: [`${read.join(", ")} -> ${pat(chart[p])}.`],
    });
  }
  for (let p = 9; p <= 16; p++) {
    const [a, b] = SUM_RULE[p];
    out.push({
      place: p,
      figure: figureText(chart[p]),
      how: `H${a} + H${b}, added tier by tier (same symbols give Rekha, different give Bindu).`,
      detail: explainAddition(chart[a], chart[b], `H${a}`, `H${b}`),
    });
  }
  return out;
}

// ---------------------------------------------------------------------------- the result
export function explainResult(result: PredictionResult, house: number, type: AgamNirgam): string[] {
  if (!result.chart || !result.resultFigure) return [];
  const chart = result.chart;
  const hs = result.formulaHouses;
  const lines: string[] = [];
  if (hs.length === 1) {
    lines.push(
      house === 5
        ? "House 5 is never added to House 1 (notes 2.4 rule 5), so the figure in House 5 is the result."
        : house >= 13 && hs[0] === house
          ? `House ${house} is a witness (Sakshi) house and is read directly, so its own figure is the result.`
          : `Direct method: House ${house} is read on its own, so its figure is the result.`
    );
    lines.push(`House ${hs[0]} holds ${figureText(chart[hs[0]])}.`);
  } else {
    lines.push(
      hs.length === 2 && hs[1] === 1
        ? `Standard rule: the question house (H${hs[0]}) is added to House 1 (the querent).`
        : `Scenario formula ${hs.map((h) => `H${h}`).join(" + ")}: the figures are added one after another.`
    );
    let acc = chart[hs[0]];
    let accLabel = `H${hs[0]}`;
    for (const h of hs.slice(1)) {
      lines.push(`${accLabel} + H${h}:`);
      for (const l of explainAddition(acc, chart[h], accLabel, `H${h}`)) lines.push(`  ${l}`);
      acc = addFigure(acc, chart[h]);
      accLabel = `(${accLabel} + H${h})`;
    }
  }
  const sthir = fig(house);
  if (result.judgedBy === "WITNESS") {
    lines.push(
      "A witness house does not answer Yes/No. It grades the result of the houses it supports (notes 9.1): auspicious = rock-solid, inauspicious = shaky/average."
    );
    const f = FIGURES.find((x) => x.pattern.join("") === result.resultFigure!.join(""))!;
    lines.push(
      result.sthanBali
        ? `The figure is House ${house}'s own Sthir figure (${sthir.sourceName}), strong in its own house: rock-solid.`
        : `The figure is ${f.sourceName}, ${f.auspiciousness}: ` +
            (result.witnessGrade === "ROCK_SOLID"
              ? "rock-solid."
              : result.witnessGrade === "SHAKY_AVERAGE"
                ? "shaky / average."
                : "average (moderate figures are neither auspicious nor inauspicious, so not rock-solid).")
    );
    return lines;
  }
  lines.push(
    result.sthanBali
      ? `Sthan Bali: the result equals House ${house}'s own Sthir Kundali figure (${sthir.sourceName}), so the answer is Yes whatever the question type.`
      : `Sthan Bali check: House ${house}'s own Sthir Kundali figure is ${sthir.sourceName} (${pat(sthir.pattern)}); the result is different, so the question type decides.`
  );
  if (!result.sthanBali) {
    const first = result.resultFigure[0];
    const resultType = first === "-" ? "Agam (incoming)" : "Nirgam (outgoing)";
    lines.push(
      `The result's first (Fire) symbol is ${sym(first)}, which makes it ${resultType}. The question is ${type === "AGAM" ? "Agam" : "Nirgam"}. ` +
        (result.status === "YES" ? "They agree, so the answer is Yes." : "They differ, so the answer is No.")
    );
  }
  return lines;
}

// ---------------------------------------------------------------------------- timing and quick duration
export function explainTiming(t: TimingResult, resultFigure: FigurePattern): string[] {
  if (t.unavailable || t.sthirHouseId === null) return ["The result figure did not match a Sthir Kundali figure, so no timing table applies."];
  const f = fig(t.sthirHouseId);
  const block = TIMING_BLOCKS.find((b) => b.timingNumber === t.timingNumber)!;
  const lines = [
    `The result ${figureText(resultFigure)} is Sthir Kundali figure #${f.id}, so its own Harfa (timing) table is used (Timings table block ${t.timingNumber}, ${block.shakalName}).`,
    "Every place of this chart that holds the same figure is looked up in that table.",
  ];
  if (t.noPlaceMatch) {
    lines.push("No place of this chart holds that figure, so the table gives nothing; the quick-duration estimate is used instead (notes 11.3, Tier 2A).");
    return lines;
  }
  for (const m of t.matches) lines.push(`Place ${m.place}: ${m.days} days, ${m.months} months, ${m.years} years.`);
  const d = t.matches.reduce((s, m) => s + m.days, 0);
  const mo = t.matches.reduce((s, m) => s + m.months, 0);
  const y = t.matches.reduce((s, m) => s + m.years, 0);
  if (t.matches.length > 1) lines.push(`Added together: ${d} days, ${mo} months, ${y} years.`);
  lines.push(
    `Normalised (30 days = 1 month, 12 months = 1 year): ${d} days = ${Math.floor(d / 30)} month(s) ${d % 30} days; ` +
      `${mo + Math.floor(d / 30)} months = ${Math.floor((mo + Math.floor(d / 30)) / 12)} year(s) ${(mo + Math.floor(d / 30)) % 12} months -> ` +
      `${t.totalYears}y ${t.totalMonths}m ${t.totalDays}d.`
  );
  return lines;
}

export function explainQuickDuration(q: QuickDurationResult, resultFigure: FigurePattern): string[] {
  if (q.sthirHouseId === null) return ["The result figure did not match a Sthir Kundali figure."];
  const weights = q.mode === "NORMAL" ? [1, 2, 3, 4] : [0, 2, 3, 4];
  const terms = resultFigure.map((s, i) =>
    q.mode === "SHORT" && i === 0 ? `${TIERS[i]} not counted in short mode` : `${TIERS[i]} ${s === "0" ? `Bindu = ${weights[i]}` : "Rekha = 0"}`
  );
  const unitRule =
    q.mode === "NORMAL"
      ? "Sthir houses 1-4 = Days, 5-8 = Weeks, 9-12 = Months, 13-16 = Years"
      : "Sthir houses 1-7 = Minutes, 8-16 = Hours";
  return [
    `Abjad count: each Bindu scores its tier's value (Fire 1, Air 2, Water 3, Earth 4); a Rekha scores 0. ${terms.join("; ")} -> ${q.count}.`,
    `Unit from the result's Sthir house (#${q.sthirHouseId}): ${unitRule} -> ${q.unitLabel}.`,
  ];
}

// ---------------------------------------------------------------------------- Prastar
export function explainPrastar(chart: PrashnaChart, number: number): string[] {
  return [
    `Figure 14 = Place 14 (${figureText(chart[14])}), Figure 15 = Place 15 (${figureText(chart[15])}), Figure 13 = Place 13 (${figureText(chart[13])}).`,
    "Place 13 + Place 14 always gives Place 15, so only 128 different triples can occur; each is one Prastar in Ramal Jyotish Sangraha.",
    `This triple is printed as Prastar ${number} of 128.`,
  ];
}

export { sym as symbolName };

// ---------------------------------------------------------------------------- other screens
/** Houses added in order, tier by tier ("H1 + H4 + H9"). A single house is read directly. */
export function explainFormulaHouses(chart: PrashnaChart, houses: number[]): string[] {
  if (houses.length === 0) return [];
  if (houses.length === 1) return [`House ${houses[0]} is read directly (no House 1 added): ${figureText(chart[houses[0]])}.`];
  const out: string[] = [];
  let acc = chart[houses[0]];
  let label = `H${houses[0]}`;
  for (const h of houses.slice(1)) {
    out.push(`${label} + H${h}:`);
    for (const l of explainAddition(acc, chart[h], label, `H${h}`)) out.push(`  ${l}`);
    acc = addFigure(acc, chart[h]);
    label = `(${label} + H${h})`;
  }
  return out;
}

/** "Start + N - 1" relationship counting, step by step. */
export function explainChainSteps(path: number[], steps: number[], final: number): string[] {
  const out = steps.map((n, i) => {
    const raw = path[i] + n - 1;
    return `Step ${i + 1}: House ${path[i]} + ${n} - 1 = ${raw}${raw > 16 ? `, more than 16, so subtract 16 -> House ${path[i + 1]}` : ` -> House ${path[i + 1]}`}.`;
  });
  return [...out, `The relative's house is House ${final}; House 1 is then added to it, as for any question.`];
}

export const TAKRAR_EXPLAIN = [
  "Houses 1 to 4 are the four Mother figures (Attempt 1: the four you cast).",
  "Houses 5 to 8: each row of H1 to H4 is turned into a column (H5 = top row, H6 = second row, H7 = third row, H8 = bottom row).",
  "Houses 9 to 12: H9 = H1 + H2, H10 = H3 + H4, H11 = H5 + H6, H12 = H7 + H8. Houses 13 to 16: H13 = H9 + H10, H14 = H11 + H12, H15 = H13 + H14, H16 = H15 + H1.",
  "Addition is tier by tier: the same symbols give Rekha (-), different symbols give Bindu (0).",
  "The four pairs checked are H1 = H13, H2 = H10, H3 = H11 and H4 = H14. All four must hold at once.",
  "If any pair fails, the next attempt is re-seeded: new H1 = old H13, new H2 = old H10, new H3 = old H11, new H4 = old H14; no new cards are drawn.",
  "The attempt at which all four pairs match gives the grade: 1 greatest, 2 exceptional, 3 very good, 4 good, 5 average, 6 or more a difficult year (notes, Module 2).",
];
