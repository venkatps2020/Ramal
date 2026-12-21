import { HOUSE_INTERPRETATIONS } from "@/lib/data/houses";
import type { AgamNirgam, PredictionResult } from "@/lib/types";

/** The answer in everyday words, for the top of the report. */
export function plainSummary(r: PredictionResult, house: number, type: AgamNirgam): { headline: string; lines: string[] } {
  const theme = HOUSE_INTERPRETATIONS.find((h) => h.id === house)?.primaryTheme ?? `House ${house}`;
  const topic = theme.split("/")[0].trim().toLowerCase();
  if (r.status === "CANT_PREDICT_TODAY")
    return { headline: "The chart cannot give an answer today.", lines: ["The figures formed a pattern that blocks a reading. Use the re-cast (Inqilab) button shown below, or try again on another day."] };
  if (r.status === "CALCULATION_ERROR") return { headline: "Something went wrong.", lines: ["Please check the four figures and try again."] };
  const direction = type === "AGAM" ? "something coming to you" : "something leaving you";
  if (r.witnessGrade) {
    const solid = r.witnessGrade === "ROCK_SOLID";
    return {
      headline: solid ? "The supporting house is solid." : "The supporting house is shaky or average.",
      lines: ["This is a confirming house, so it grades how reliable the main result is rather than answering Yes or No. Ask the question in its own topic house for a Yes or No."],
    };
  }
  const yes = r.status === "YES";
  const lines = [`Your question is about ${topic}, treated as ${direction}.`];
  lines.push(yes ? "The chart favours it." : "The chart does not favour it.");
  if (r.sthanBali) lines.push("The house holds its own figure (Sthan Bali), which makes the answer stronger.");
  if (yes && r.timing && !r.timing.noPlaceMatch) lines.push("A time estimate is given below.");
  return { headline: yes ? "In plain words: Yes." : "In plain words: No.", lines };
}
