// Strength layer (Phase 4): readings that grade how strong a result is. None of them changes the Yes/No; the notes
// give them as supporting judgements (chapter 2, section 3.0, section 11.8). Tables: data/strength-tables.ts.
import { FIGURES } from "@/lib/data/figures";
import {
  AVDAH,
  AVDAH_BOOK_NOTE,
  AVDAH_RELATION,
  ELEMENT_RELATION,
  HOUSE_ELEMENT,
  HOUSE_ELEMENT_NOTES,
  aspectingHouse,
  avdahPosition,
  type Element,
} from "@/lib/data/strength-tables";
import { patternsEqual } from "@/lib/engines/figure";
import { patternToFigureId } from "@/lib/engines/casting";
import { TRIKONA_HOUSES } from "@/lib/engines/procedures";
import type { FigurePattern, PrashnaChart } from "@/lib/types";

export type Effect = "supports" | "weakens" | "neutral";
export interface StrengthFactor {
  key: string;
  title: string;
  effect: Effect;
  /** One-line verdict. */
  text: string;
  /** Working and caveats. */
  lines: string[];
  /** Notes section and book page. */
  source: string;
}
export interface StrengthReport {
  factors: StrengthFactor[];
  supports: number;
  weakens: number;
}

const fig = (p: FigurePattern) => FIGURES.find((f) => f.id === patternToFigureId(p))!;
const label = (p: FigurePattern) => `${fig(p).sourceName} (#${fig(p).id})`;
const SHUBH = ["Extremely Auspicious", "Auspicious", "Moderately Auspicious"];
const ASHUBH = ["Inauspicious", "Extremely Inauspicious", "Moderately Inauspicious"];

/** Element strength of a figure placed in a house: own or friendly element = strong; moderate = medium; enemy = weak. */
export function elementStrength(figElement: Element, houseElement: Element): { grade: "Strong" | "Medium" | "Weak"; why: string } {
  if (figElement === houseElement) return { grade: "Strong", why: `own element (${figElement})` };
  const r = ELEMENT_RELATION[figElement];
  if (r.friend === houseElement) return { grade: "Strong", why: `${houseElement} is friendly to ${figElement}` };
  if (r.enemy === houseElement) return { grade: "Weak", why: `${houseElement} is the enemy of ${figElement}` };
  return { grade: "Medium", why: `${houseElement} is moderately friendly to ${figElement}` };
}

function placement(chart: PrashnaChart, house: number): StrengthFactor {
  const p = chart[house];
  const f = fig(p);
  const el = f.element as Element;
  const a = elementStrength(el, HOUSE_ELEMENT[house]);
  const b = elementStrength(el, HOUSE_ELEMENT_NOTES[house]);
  return {
    key: "element",
    title: `Element strength of the figure in House ${house}`,
    effect: a.grade === "Strong" ? "supports" : a.grade === "Weak" ? "weakens" : "neutral",
    text: `${label(p)} (${el}) in House ${house} (${/^[AEIOU]/.test(HOUSE_ELEMENT[house]) ? "an" : "a"} ${HOUSE_ELEMENT[house]} house): ${a.grade}, ${a.why}.`,
    lines: [
      a.grade === "Strong" ? "A strong placement gives reliable, positive outcomes." : a.grade === "Weak" ? "A weak placement brings delays, obstacles or undesired results." : "A medium placement: outcomes neither strongly favoured nor blocked.",
      b.grade === a.grade
        ? `The notes' other scheme (2.6, each house takes the element of its own Sthir figure) gives the same: House ${house} is ${HOUSE_ELEMENT_NOTES[house]}.`
        : `The notes' other scheme (2.6, each house takes the element of its own Sthir figure) makes House ${house} ${HOUSE_ELEMENT_NOTES[house]}, which would give ${b.grade} (${b.why}). The Final book's trikona scheme is used.`,
    ],
    source: "Final book p. 316 (houses by trikona); notes 2.5, 2.6, 2.6.2, 2.11",
  };
}

function aspect(chart: PrashnaChart, house: number): StrengthFactor | null {
  const a = aspectingHouse(house);
  if (a === null) return null;
  const p = chart[a];
  const g = fig(p).auspiciousness;
  const good = SHUBH.includes(g);
  const bad = ASHUBH.includes(g);
  return {
    key: "aspect",
    title: `Opposition aspect (Mukabil Drishti) from House ${a}`,
    effect: good ? "supports" : bad ? "weakens" : "neutral",
    text: `House ${a}, facing House ${house}, holds ${label(p)} (${g}): ${good ? "it strengthens" : bad ? "it afflicts" : "neither strengthens nor afflicts"} House ${house}.`,
    lines: [bad ? "Expect delays, objections or hidden costs from that side before the result comes." : good ? "The facing house adds its support to the result." : "A moderate figure casts no strong aspect."],
    source: "Notes 2.12, 2.12.1; Final book p. 316",
  };
}

function lifeStatus(p: FigurePattern, what: string, key: string): StrengthFactor {
  const pos = avdahPosition(p);
  const a = AVDAH[pos];
  return {
    key,
    title: `Avdah life status of the ${what}`,
    effect: a.status === "Alive" ? "supports" : a.status === "Dead" ? "weakens" : "neutral",
    text: `${label(p)} is ${a.status} in the Avdah row chart (position ${pos}): ${a.status === "Alive" ? "active and able to deliver results" : a.status === "Dead" ? "inactive or blocked" : "doubtful"}.`,
    lines: [`The row chart's result for this position: ${a.result}.`, AVDAH_BOOK_NOTE],
    source: "Notes 2.7, 2.7.1; Final book pp. 272-273",
  };
}

function repetition(chart: PrashnaChart, house: number, result: FigurePattern): StrengthFactor {
  const p = chart[house];
  const again = Array.from({ length: 16 }, (_, i) => i + 1).filter((h) => h !== house && patternsEqual(chart[h], p));
  const resultAt = Array.from({ length: 16 }, (_, i) => i + 1).filter((h) => patternsEqual(chart[h], result));
  const lines = [
    again.length ? `${label(p)} (House ${house}) repeats in House ${again.join(", ")}: its influence on those areas is intensified.` : `${label(p)} (House ${house}) does not repeat elsewhere.`,
    resultAt.length ? `The result figure ${label(result)} also appears in House ${resultAt.join(", ")}.` : `The result figure ${label(result)} does not appear in the chart.`,
  ];
  const g = fig(p).auspiciousness;
  return {
    key: "takrar",
    title: "Repetition of figures (Takrarikaran)",
    effect: again.length === 0 ? "neutral" : SHUBH.includes(g) ? "supports" : ASHUBH.includes(g) ? "weakens" : "neutral",
    text: again.length
      ? `The question house's figure repeats ${again.length} time${again.length > 1 ? "s" : ""}, which intensifies it (${g.toLowerCase()}).`
      : "The question house's figure does not repeat; no intensification.",
    lines,
    source: "Notes 3.0; Final book p. 316",
  };
}

function ownHouses(chart: PrashnaChart, house: number): StrengthFactor {
  const own = Array.from({ length: 16 }, (_, i) => i + 1).filter((h) => patternsEqual(chart[h], FIGURES.find((f) => f.id === h)!.pattern));
  const inQ = own.includes(house);
  return {
    key: "sthan-bali",
    title: "Figures in their own house (Sthan Bali)",
    effect: inQ ? "supports" : "neutral",
    text: own.length ? `Own-house figures in House ${own.join(", ")}${inQ ? `, including the question house ${house}` : ""}.` : "No figure sits in its own Sthir house.",
    lines: ["A figure in its own Sthir house is strong by position (notes 2.1, 2.6)."],
    source: "Notes 2.1, 2.6",
  };
}

function witness(chart: PrashnaChart, house: number): StrengthFactor | null {
  if (house >= 13) return null;
  const w = Number(Object.entries(TRIKONA_HOUSES).find(([, hs]) => hs.includes(house))![0]);
  const p = chart[w];
  const g = fig(p).auspiciousness;
  const own = patternsEqual(p, FIGURES.find((f) => f.id === w)!.pattern);
  const good = SHUBH.includes(g) || own;
  const bad = ASHUBH.includes(g);
  return {
    key: "witness",
    title: `Witness House ${w}`,
    effect: good ? "supports" : bad ? "weakens" : "neutral",
    text: `House ${w} holds ${label(p)} (${g}${own ? ", its own figure: Sthan Bali" : ""}): the result is ${good ? "rock-solid" : bad ? "shaky / average" : "average"}.`,
    lines: [`House ${w} confirms Houses ${TRIKONA_HOUSES[w].filter((h) => h !== w).join(", ")} (notes 9.1).`],
    source: "Notes 3.0, 9.1",
  };
}

/** Notes 11.8 Dhuank: dots (open, manifest) per element tier over all 16 houses. Fire/Air = fast, Water/Earth = gradual. */
export function dhuank(chart: PrashnaChart): StrengthFactor {
  const tiers = [0, 0, 0, 0];
  for (let h = 1; h <= 16; h++) chart[h].forEach((s, i) => (tiers[i] += s === "0" ? 1 : 0));
  const fast = tiers[0] + tiers[1];
  const slow = tiers[2] + tiers[3];
  const pace = fast > slow ? "fast or abrupt (Fire / Air dominant)" : slow > fast ? "gradual and steady (Water / Earth dominant)" : "balanced between fast and gradual";
  return {
    key: "dhuank",
    title: "Pace of the outcome (Dhuank elemental balance)",
    effect: "neutral",
    text: `The outcome is likely to come ${pace}.`,
    lines: [`Dots per tier across the 16 houses: Fire ${tiers[0]}, Air ${tiers[1]}, Water ${tiers[2]}, Earth ${tiers[3]} (Fire + Air ${fast}, Water + Earth ${slow}).`, "Notes 11.8: Fire/Air dominance accelerates fast or volatile outcomes; Water/Earth grounds slow, steady ones."],
    source: "Notes 11.8",
  };
}

/** Notes 2.9: how the other party's figure (House 7) stands to the querent's (House 1) in the Avdah friend / enemy table. */
export function avdahPair(chart: PrashnaChart, a = 1, b = 7): StrengthFactor {
  const pa = chart[a];
  const pb = chart[b];
  const rel = (x: FigurePattern, y: FigurePattern) => {
    const r = AVDAH_RELATION[avdahPosition(x)];
    const s = y.join("");
    return s === r.friend ? "Friend" : s === r.enemy ? "Enemy" : s === r.neutral ? "Neutral" : null;
  };
  const ab = rel(pa, pb);
  const ba = rel(pb, pa);
  const any = ab ?? ba;
  return {
    key: "avdah-pair",
    title: `Querent (House ${a}) and other party (House ${b}): Avdah friend / enemy`,
    effect: any === "Friend" ? "supports" : any === "Enemy" ? "weakens" : "neutral",
    text: any
      ? `${label(pb)} is the ${ab ?? "?"} counterpart of ${label(pa)}${ba ? `; seen from House ${b}, House ${a} is its ${ba}` : ""}.`
      : `The table lists no friend, enemy or neutral relation between ${label(pa)} and ${label(pb)}.`,
    lines: ["Each Avdah position has one friend, one enemy and one neutral pattern (notes 2.9); most pairs are not listed.", "The Final book p. 279 differs from the notes in three cells (see strength-tables.ts); the notes are used."],
    source: "Notes 2.9; Final book p. 279",
  };
}

/** All strength factors for a question on `house` whose result figure is `result`. */
export function strengthReport(chart: PrashnaChart, house: number, result: FigurePattern): StrengthReport {
  const factors = [
    placement(chart, house),
    aspect(chart, house),
    witness(chart, house),
    lifeStatus(chart[house], "question house's figure", "avdah-house"),
    lifeStatus(result, "result figure", "avdah-result"),
    repetition(chart, house, result),
    ownHouses(chart, house),
    dhuank(chart),
    ...(house === 7 ? [avdahPair(chart)] : []),
  ].filter((f): f is StrengthFactor => f !== null);
  return { factors, supports: factors.filter((f) => f.effect === "supports").length, weakens: factors.filter((f) => f.effect === "weakens").length };
}
