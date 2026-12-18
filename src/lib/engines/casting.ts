// The notes manual's chart-casting methods (Ramal_Shastra_Notes_Final.docx, section 2.3).
// Method 1 (16-card deck) and Method 2 (dice) are physical draws -- the UI takes the
// resulting figures directly. Methods 3-5 are arithmetic and live here so they can be
// tested against the notes' own worked examples.
import { FIGURES } from "@/lib/data/figures";
import { patternsEqual } from "@/lib/engines/figure";
import type { FigurePattern } from "@/lib/types";

export type FourIds = [number, number, number, number];

/** Sthir figure id (1-16) whose pattern equals `pattern`. */
export function patternToFigureId(pattern: FigurePattern): number {
  const f = FIGURES.find((fig) => patternsEqual(fig.pattern, pattern));
  if (!f) throw new Error(`No Sthir figure for pattern ${pattern.join("")}`);
  return f.id;
}

/** Method 3: number mod 16; an exact multiple of 16 (remainder 0) is Card 16 (Tariq). */
export function remainderCard(n: number): number {
  if (!Number.isInteger(n) || n < 1) throw new Error(`Number must be a positive integer, got ${n}`);
  const r = n % 16;
  return r === 0 ? 16 : r;
}

export function castByNumbers(numbers: [number, number, number, number]): FourIds {
  return numbers.map(remainderCard) as FourIds;
}

/**
 * Method 4: 16 numbers (4 per house, H1-H4). Only the units digit counts: odd = Bindu ("0"),
 * even = Rekha ("-"), stacked top to bottom as Fire, Air, Water, Earth.
 */
export function castByLastDigits(numbers: number[]): FourIds {
  if (numbers.length !== 16) throw new Error("Method 4 needs exactly 16 numbers");
  const ids: number[] = [];
  for (let h = 0; h < 4; h++) {
    const pattern = numbers.slice(h * 4, h * 4 + 4).map((n) => (Math.abs(Math.trunc(n)) % 2 === 1 ? "0" : "-")) as FigurePattern;
    ids.push(patternToFigureId(pattern));
  }
  return ids as FourIds;
}

export const CIRCLE_DIVISORS = [4, 7, 12, 16] as const;

/** Method 5: zeros counted in four circles, divided by 4/7/12/16; remainder + 7, minus 16 if above 16. */
export function castByCircles(counts: [number, number, number, number]): FourIds {
  return counts.map((c, i) => {
    if (!Number.isInteger(c) || c < 0) throw new Error(`Zero count must be a non-negative integer, got ${c}`);
    const v = (c % CIRCLE_DIVISORS[i]) + 7;
    return v > 16 ? v - 16 : v;
  }) as FourIds;
}
