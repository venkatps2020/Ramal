// Inqilab re-casting (notes section 2.4, rule 4): when Place 1 or 15 shows four identical symbols the
// chart is not read. The notes allow deriving four new Mother Figures from the existing chart:
//   H1 = H13 + H1,  H2 = H14 + H4,  H3 = H15 + H7,  H4 = H16 + H10
// after which Places 5-16 are expanded in the normal way.
import { addFigure } from "@/lib/engines/figure";
import { patternToFigureId, type FourIds } from "@/lib/engines/casting";
import type { InqilabStep, PrashnaChart } from "@/lib/types";

export const INQILAB_PAIRS: ReadonlyArray<readonly [number, number]> = [
  [13, 1],
  [14, 4],
  [15, 7],
  [16, 10],
];

export function inqilabMotherFigureIds(chart: PrashnaChart): FourIds {
  return INQILAB_PAIRS.map(([a, b]) => patternToFigureId(addFigure(chart[a], chart[b]))) as FourIds;
}

/** Each new Mother Figure with the two original places it was added from. */
export function inqilabSteps(chart: PrashnaChart): InqilabStep[] {
  return INQILAB_PAIRS.map(([a, b], i) => {
    const result = addFigure(chart[a], chart[b]);
    return { newHouse: i + 1, a, b, aFigure: chart[a], bFigure: chart[b], result, resultId: patternToFigureId(result) };
  });
}
