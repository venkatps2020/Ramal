// Quick methods (Phase 5): answers from a single figure or a few numbers, without the 16-house chart.
//   A. First figure alone (notes 11.9: Shakunavali and Prashnavali)
//   B. Chakravali (notes 11.10: the figure's ruling planet, its weekday and the 5th-night alternative)
//   C. Ramala numerology (notes 11.11: two-digit grid; four yantras with 18 topic tables)
//   D. Ramal Shodashi question chart (Trifala Ramal vowel workbook: 16 questions x 16 figures -> vowel -> answer)
//   E. Vijadah row time chart (notes 2.10), used as an alternative timing on the result.
import { FIGURES } from "@/lib/data/figures";
import { QUICK } from "@/lib/data/quick-methods";
import { patternsEqual } from "@/lib/engines/figure";
import type { FigurePattern, PrashnaChart } from "@/lib/types";

export const WEEKDAYS = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
const PLANET_DAY: Record<string, string> = {
  Sun: "Sunday",
  Moon: "Monday",
  Mars: "Tuesday",
  Mercury: "Wednesday",
  Jupiter: "Thursday",
  Venus: "Friday",
  Saturn: "Saturday",
};
const figName = (id: number) => FIGURES.find((f) => f.id === id)!.sourceName;

// ---------------------------------------------------------------------------- A + B. first figure alone
export interface FirstFigureReading {
  id: number;
  shakunavali: string[];
  prashnavali: string[];
  takeaway: string;
  lord: string;
  /** Notes 11.10 text for the lord. */
  planetText: string;
  /** Daytime of the lord's weekday, or the night of the 5th weekday from it (Rahu: Saturday night, Ketu: Sunday night). */
  timing: string;
  /** Is today the lord's own weekday? */
  todayIsLordDay: boolean;
  today: string;
  lordNote: string | null;
}
export function firstFigure(id: number, date = new Date()): FirstFigureReading {
  const t = QUICK.first[String(id)];
  // Owner ruling 2026-12-18: the lord follows the Sthir Kundali (Final book p. 97, notes 2.1), not 11.10's own table,
  // which swaps Rahu and Ketu for Kabjatul Kharij and Utpatul Kharij.
  const lord = FIGURES.find((f) => f.id === id)!.lord;
  const today = WEEKDAYS[date.getDay()];
  const day = PLANET_DAY[lord];
  const timing = day
    ? `Act in the daytime on ${day}, or, if that is not possible, on the night of ${QUICK.fifthDay[day]} (the 5th weekday from ${day}).`
    : lord === "Rahu"
      ? "Rahu indicates Saturday night."
      : "Ketu indicates Sunday night.";
  const tableLord = QUICK.chakravaliLord[String(id)];
  return {
    id,
    ...t,
    lord,
    planetText: QUICK.planetText[lord === "Rahu" || lord === "Ketu" ? "Rahu or Ketu" : lord],
    timing,
    todayIsLordDay: day === today,
    today,
    lordNote:
      tableLord !== lord
        ? `The lord is ${lord}, as in the Sthir Kundali (Final book p. 97). Notes section 11.10 names ${tableLord} instead (its text says "Rahu rules Kabjul-Khariz, Ketu rules Atab-e-Khariz"); not followed.`
        : null,
  };
}

// ---------------------------------------------------------------------------- C1. two-digit grid
export function numberGrid(first: number, second: number) {
  if (![first, second].every((n) => Number.isInteger(n) && n >= 1 && n <= 5)) throw new Error("Pick 1-5 twice");
  const n = first * 10 + second;
  const rem = n % 7;
  const day = WEEKDAYS[(rem === 0 ? 7 : rem) - 1];
  return {
    number: n,
    answer: QUICK.gridAnswers[String(n)],
    remainder: rem,
    day,
    night: QUICK.fifthDay[day],
    working: `${n} / 7 leaves ${rem}; counting Sunday = 1, that is ${day}.`,
  };
}

// ---------------------------------------------------------------------------- C2. four yantras
export function yantraReading(picks: [number, number, number, number], topicNo: number) {
  picks.forEach((p, i) => {
    if (!QUICK.yantras[i].flat().includes(p)) throw new Error(`Yantra ${i + 1} has no ${p}`);
  });
  const sum = picks.reduce((a, b) => a + b, 0);
  const rem = sum % 9 === 0 ? 9 : sum % 9;
  const topic = QUICK.topics.find((t) => t.no === topicNo)!;
  return { sum, remainder: rem, topic: topic.topic, answer: topic.answers[rem - 1], working: `${picks.join(" + ")} = ${sum}; ${sum} / 9 leaves ${sum % 9}${sum % 9 === 0 ? " (taken as 9)" : ""}.` };
}

// ---------------------------------------------------------------------------- D. Ramal Shodashi question chart
export const VOWEL_LABEL: Record<string, string> = {
  a: "a", aa: "aa", i: "i", ee: "ee", u: "u", oo: "oo", ri: "ri", ree: "ree", lri: "lri", lree: "lree", e: "e", ai: "ai", o: "o", au: "au", am: "am / an", aha: "ah",
};
/**
 * The workbook's chart lists question 6 as "Is the person sincere?" and question 7 as "Will the stolen property be
 * recovered?", but the answers its vowel tables give at row 6 are about stolen property and at row 7 about the
 * person's sincerity (every one of the 16 vowels). The question texts are paired with the answers that address them.
 */
export const SHODASHI_SWAP_NOTE =
  "In the source chart, questions 6 and 7 are printed in the other order from their answers: the answers at row 6 are about stolen property and those at row 7 about a person's sincerity, for every vowel. The app pairs each question with the answers that address it.";
export function shodashiQuestions(): Array<{ row: number; text: string }> {
  const q = QUICK.shodashi.questions;
  return Array.from({ length: 16 }, (_, i) => i + 1).map((row) => ({ row, text: row === 6 ? q["7"] : row === 7 ? q["6"] : q[String(row)] }));
}
export function shodashi(row: number, figureId: number) {
  const pos = QUICK.shodashi.sequence.indexOf(figureId) + 1;
  if (pos < 1 || row < 1 || row > 16) throw new Error("bad input");
  const vowel = QUICK.shodashi.vowels[(row - 1 + pos - 1) % 16];
  return {
    position: pos,
    vowel,
    vowelLabel: VOWEL_LABEL[vowel] ?? vowel,
    answer: QUICK.shodashi.answers[vowel][String(figureId)],
    working: `${figName(figureId)} is figure ${pos} of the chart's sequence; question ${row} at figure ${pos} gives the vowel "${VOWEL_LABEL[vowel] ?? vowel}", and that vowel's table gives the answer for ${figName(figureId)}.`,
  };
}

// ---------------------------------------------------------------------------- E. Vijadah timing
const UNITS = ["days", "weeks", "months", "years"];
/** Notes 2.10: value at (place, face) with the unit set by the place's group (1-4 days, 5-8 weeks, 9-12 months, 13-16 years). */
export function vijadahValue(face: FigurePattern, place: number): { value: number; unit: string } {
  const col = QUICK.vijadahFaces.indexOf(face.join(""));
  return { value: QUICK.vijadah[place - 1][col], unit: UNITS[Math.floor((place - 1) / 4)] };
}
export function vijadahTiming(chart: PrashnaChart, result: FigurePattern) {
  const places = Array.from({ length: 16 }, (_, i) => i + 1).filter((h) => patternsEqual(chart[h], result));
  return places.map((place) => ({ place, ...vijadahValue(result, place) }));
}
