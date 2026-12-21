// A plain summary of how firm a reading is. DERIVED for display only: it counts the strength checks the app already shows
// (strength.ts) and never changes the Yes/No. See CLAUDE.md "Ask a Question report upgrades".
import { FIGURES } from "@/lib/data/figures";
import { patternToFigureId } from "@/lib/engines/casting";
import type { FigurePattern, PredictionResult } from "@/lib/types";

export interface ReadingStrength {
  label: string;
  tone: "strong" | "ok" | "caution";
  detail: string;
}

export function readingStrength(result: PredictionResult, counts: { supports: number; weakens: number; total: number }): ReadingStrength | null {
  if (result.status === "CANT_PREDICT_TODAY" || result.status === "CALCULATION_ERROR") return null;
  const neutral = Math.max(0, counts.total - counts.supports - counts.weakens);
  const detail = `${counts.supports} of ${counts.total} checks support this reading, ${counts.weakens} weaken it${neutral ? `, ${neutral} neutral` : ""}.`;
  if (result.witnessGrade) {
    return result.witnessGrade === "ROCK_SOLID"
      ? { label: "Solid support", tone: "strong", detail }
      : { label: "Shaky or average support", tone: "caution", detail };
  }
  const net = counts.supports - counts.weakens;
  const word = result.status === "YES" ? "Yes" : "No";
  if (net >= 2) return { label: `Strong ${word}`, tone: "strong", detail };
  if (net >= 0) return { label: word, tone: "ok", detail };
  return { label: `${word}, with cautions`, tone: "caution", detail };
}

/** True when the result figure is one of the inauspicious ones (Sthir Kundali, Final book p. 97). */
export function resultIsInauspicious(result: FigurePattern | null): boolean {
  if (!result) return false;
  const f = FIGURES.find((x) => x.id === patternToFigureId(result));
  return !!f && /inauspicious/i.test(f.auspiciousness);
}
