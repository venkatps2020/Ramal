// Question-result judgement. Source: Prediction!D42:G45 formulas, plus the
// confirming notes at Prediction!row55 ("Alternately for Agam question if
// you get Nirgam answer then it is no") and row56 ("For Nirgam Question if
// it get Agam Answer in Auspicious sheet then also it is No").
//
// IMPORTANT divergence from the master spec's descriptive pseudocode (§14),
// documented rather than silently resolved: the spec's prose describes the
// Agam/Nirgam test as "result.nature in {DAKHIL, SABIT}" / "{KHARIJ,
// MUNQALIB}" -- a 4-symbol figure classification. The actual workbook
// formula (Prediction!G42) tests ONLY the first symbol (tez position) of
// the result figure. Rows 55-56 restate the same rule the other way round,
// in terms of the result figure's own Agam/Nirgam Type (as classified in
// Stihir Kundali!row9): "Agam question + Nirgam-type answer -> No" and
// "Nirgam question + Agam-type answer -> No" -- i.e. exactly the else
// branches below, made explicit rather than left as an implicit fallthrough.
//
// These two phrasings are not independent rules to reconcile: verified
// against all 16 Stihir Kundali figures, first symbol "-" <=> Type "AGAM"
// and first symbol "0" <=> Type "NIRGAM" with zero exceptions (a complete
// bijection), so testing resultFigure[0] directly and looking up the
// matching figure's Type always agree. This engine uses the cheaper
// first-symbol test; resultNature() below exposes the Type-based reading
// for the trace/UI, so the practitioner sees the domain-meaningful framing
// rather than raw "-"/"0" symbols.
import { FIGURES } from "@/lib/data/figures";
import { patternsEqual, addFigure } from "@/lib/engines/figure";
import type { AgamNirgam, AnswerStatus, FigurePattern, PrashnaChart } from "@/lib/types";

export interface JudgementResult {
  questionHouseFigure: FigurePattern;
  house1Figure: FigurePattern;
  resultFigure: FigurePattern;
  /** Houses whose figures were added (tier by tier) to form resultFigure; a single house means a Direct read. */
  formulaHouses: number[];
  sthanBali: boolean;
  /**
   * How the Yes/No was decided. AGAM_NIRGAM: the standard test on the result's first symbol. WITNESS: a direct read of
   * a Sakshi house (13-16), judged by the figure's auspiciousness -- notes 9.1 ("If auspicious, positive result is
   * rock-solid; if inauspicious, shaky/average"), Final book pp. 71-80 and Ramal-jyotish p. 1 describe the witness
   * houses only as confirming their trikona houses, never as Agam/Nirgam questions.
   */
  judgedBy: "AGAM_NIRGAM" | "WITNESS";
  /** For WITNESS judgements: Shubh, Ashubh or Moderate (the figure's auspiciousness class). */
  witnessQuality: "SHUBH" | "ASHUBH" | "MODERATE" | null;
  /**
   * For WITNESS judgements, the notes' own grade (section 9.1), shown instead of Yes/No: a witness house does not answer
   * the question, it grades the result of the houses it supports. ROCK_SOLID = auspicious figure (or the house's own
   * Sthir figure, Sthan Bali); SHAKY_AVERAGE = inauspicious figure; AVERAGE = moderate figure (neither auspicious
   * nor inauspicious, so not rock-solid). `status` stays YES only for ROCK_SOLID.
   */
  witnessGrade: WitnessGrade | null;
  /** The Agam/Nirgam Type of the Stihir Kundali figure the result matches, when found. */
  resultType: AgamNirgam | null;
  status: Extract<AnswerStatus, "YES" | "NO">;
}

/** Type of the Sthir figure whose pattern equals the result -- always found for a valid FigurePattern (see data-integrity tests). */
export function resultNature(resultFigure: FigurePattern): AgamNirgam | null {
  return FIGURES.find((f) => patternsEqual(f.pattern, resultFigure))?.type ?? null;
}

export type QuestionMethodChoice = "AUTO" | "ADD_H1" | "DIRECT";

export type WitnessGrade = "ROCK_SOLID" | "SHAKY_AVERAGE" | "AVERAGE";
export const WITNESS_GRADE_LABEL: Record<WitnessGrade, string> = {
  ROCK_SOLID: "Rock-solid (confirmed)",
  SHAKY_AVERAGE: "Shaky / average",
  AVERAGE: "Average",
};

// Auspiciousness classes, wording from notes section 2.1 (same sets as judgement.ts).
const SHUBH = new Set(["Extremely Auspicious", "Auspicious", "Moderately Auspicious"]);
const ASHUBH = new Set(["Inauspicious", "Extremely Inauspicious", "Moderately Inauspicious"]);
export function auspiciousnessClass(p: FigurePattern): "SHUBH" | "ASHUBH" | "MODERATE" {
  const a = FIGURES.find((f) => patternsEqual(f.pattern, p))?.auspiciousness ?? "";
  return SHUBH.has(a) ? "SHUBH" : ASHUBH.has(a) ? "ASHUBH" : "MODERATE";
}

/** True when the question is a direct read of a witness house (13-16 on its own, no House 1 added). */
export function isWitnessRead(questionHouse: number, formulaHouses: number[]): boolean {
  return questionHouse >= 13 && formulaHouses.length === 1 && formulaHouses[0] === questionHouse;
}

/**
 * Houses combined for a question on `questionHouse`.
 * Notes section 2.4 rule 5 / 9.1: Normal Ramal = Target House + House 1; House 5 is read directly (NEVER +1);
 * the Sakshi (witness) houses 13-16 are read directly; Houses 3, 4, 6, 7, 8, 12 etc. have optional Direct
 * techniques, selectable with `method`. A scenario `formulaHouses` list overrides everything.
 */
export function formulaFor(
  questionHouse: number,
  method: QuestionMethodChoice = "AUTO",
  formulaHouses?: number[]
): number[] {
  if (formulaHouses && formulaHouses.length > 0) return [...formulaHouses];
  if (questionHouse === 5) return [5];
  if (method === "DIRECT") return [questionHouse];
  if (method === "ADD_H1") return questionHouse === 1 ? [1, 1] : [questionHouse, 1];
  return questionHouse >= 13 ? [questionHouse] : [questionHouse, 1];
}

export function calculateQuestion(
  questionHouse: number,
  questionType: AgamNirgam,
  chart: PrashnaChart,
  options: { method?: QuestionMethodChoice; formulaHouses?: number[] } = {}
): JudgementResult {
  const formulaHouses = formulaFor(questionHouse, options.method, options.formulaHouses);
  for (const h of [questionHouse, ...formulaHouses]) {
    if (!chart[h]) throw new Error(`House out of range: ${h}`);
  }
  const questionHouseFigure = chart[questionHouse];
  const house1Figure = chart[1];
  const resultFigure = formulaHouses.map((h) => chart[h]).reduce((acc, f) => addFigure(acc, f));
  const sthirFigure = FIGURES.find((f) => f.id === questionHouse);
  if (!sthirFigure) {
    throw new Error(`Question house out of range: ${questionHouse}`);
  }
  // Sthan Bali compares with the Sthir figure of the QUERIED house (questionHouse), also for multi-house formulas --
  // notes 2.2.2 and 2.4 rule 7 ("native Sthir Shakal of the queried house"), Ramal-jyotish p. 6 ("the house the
  // question relates to") and Final book p. 323 (H1 + H3 for siblings is Sthan Bali when it gives #3).
  const sthanBali = patternsEqual(resultFigure, sthirFigure.pattern);
  const witness = isWitnessRead(questionHouse, formulaHouses);
  const witnessQuality = witness ? auspiciousnessClass(resultFigure) : null;
  let status: "YES" | "NO";
  if (witness) {
    // Own figure in its own house is strong (notes 2.1); otherwise auspicious = confirmed, inauspicious or moderate =
    // not confirmed (notes 9.1: shaky / average).
    status = sthanBali || witnessQuality === "SHUBH" ? "YES" : "NO";
  } else if (sthanBali) {
    status = "YES";
  } else if (questionType === "AGAM" && resultFigure[0] === "-") {
    status = "YES";
  } else if (questionType === "NIRGAM" && resultFigure[0] === "0") {
    status = "YES";
    // Else branches, made explicit per Prediction!row55-56 rather than left as an implicit fallthrough:
    //   Agam question + Nirgam-type result (row55) -> No
    //   Nirgam question + Agam-type result (row56)  -> No
  } else {
    status = "NO";
  }
  return {
    questionHouseFigure,
    house1Figure,
    resultFigure,
    formulaHouses,
    sthanBali,
    judgedBy: witness ? "WITNESS" : "AGAM_NIRGAM",
    witnessQuality,
    witnessGrade: witness
      ? sthanBali || witnessQuality === "SHUBH"
        ? "ROCK_SOLID"
        : witnessQuality === "ASHUBH"
          ? "SHAKY_AVERAGE"
          : "AVERAGE"
      : null,
    resultType: resultNature(resultFigure),
    status,
  };
}
