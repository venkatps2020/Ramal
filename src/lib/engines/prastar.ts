// Prastar lookup (Ramal Jyotish Sangraha). Of the 65,536 possible charts only 128 distinct
// (Place 13, Place 14, Place 15) triples occur: Place 13 + Place 14 = Place 15 and Place 15 always has an even
// number of bindus, so (Place 14, Place 15) fixes the Prastar. Notes section 3.4: "31-Question instant booklet
// lookup (14-15-13 order) -- extract H14, H15, H13".
import { PRASTARS } from "@/lib/data/prastar";
import type { Prastar } from "@/lib/types/prastar";
import type { FigurePattern, PrashnaChart } from "@/lib/types";

const KEY = (f13: string, f14: string, f15: string) => `${f13}|${f14}|${f15}`;
const INDEX = new Map<string, Prastar>(PRASTARS.map((p) => [KEY(p.fig13, p.fig14, p.fig15), p]));

const str = (p: FigurePattern) => p.join("");

export function prastarForFigures(f13: FigurePattern, f14: FigurePattern, f15: FigurePattern): Prastar | null {
  return INDEX.get(KEY(str(f13), str(f14), str(f15))) ?? null;
}

/** The Prastar a drawn chart falls on, or null if the chart's Places 13/14/15 match none (should not happen for a valid draw). */
export function prastarForChart(chart: PrashnaChart): Prastar | null {
  return prastarForFigures(chart[13], chart[14], chart[15]);
}

export function prastarByNumber(n: number): Prastar | null {
  return PRASTARS.find((p) => p.number === n) ?? null;
}
