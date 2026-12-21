import { FIGURES } from "@/lib/data/figures";
import { patternToFigureId } from "@/lib/engines/casting";
import { plainSummary } from "@/lib/plain-summary";
import { approxDate, plainTiming } from "@/lib/plain-timing";
import { houseOneLiner } from "@/lib/plain-figure";
import type { ReadingStrength } from "@/lib/confidence";
import type { AgamNirgam, PredictionResult } from "@/lib/types";

const name = (id: number) => FIGURES.find((f) => f.id === id)?.sourceName ?? `#${id}`;

/** A short plain-text summary of a reading, for pasting into a message. */
export function buildShareText(args: {
  result: PredictionResult;
  figureIds: number[];
  house: number;
  type: AgamNirgam;
  questionLabel: string | null;
  shortTiming: boolean;
  strength: ReadingStrength | null;
  today?: Date;
}): string {
  const { result, figureIds, house, type, questionLabel, shortTiming, strength } = args;
  const ps = plainSummary(result, house, type);
  const lines = ["Ramal reading", questionLabel ? `Question: ${questionLabel}` : houseOneLiner(house)];
  lines.push(`Four starting figures (House 1 to 4): ${figureIds.map(name).join(", ")}`);
  if (result.resultFigure) lines.push(`Deciding figure: ${name(patternToFigureId(result.resultFigure))}`);
  lines.push(`Answer: ${ps.headline.replace("In plain words: ", "")}`);
  if (strength) lines.push(`How firm: ${strength.label}. ${strength.detail}`);
  if (result.status === "YES") {
    if (shortTiming && result.quickDuration?.unitLabel) lines.push(`Expected within about ${result.quickDuration.count} ${result.quickDuration.unitLabel}.`);
    else if (result.timing && !result.timing.unavailable && !result.timing.noPlaceMatch) {
      const t = { years: result.timing.totalYears, months: result.timing.totalMonths, days: result.timing.totalDays };
      lines.push(`Expected in ${plainTiming(t)} (${approxDate(t, args.today)}).`);
    }
  }
  lines.push("", "Guidance from the Ramal Shastra; not a certainty.");
  return lines.join("\n");
}
