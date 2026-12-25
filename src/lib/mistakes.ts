// The "My mistakes" list: saved misses from Real questions and the Pairs quiz, with their answers.

import type { PairQuestion } from "@/lib/pairs-quiz";
import { REAL_QUESTIONS } from "@/lib/study";
import type { MissedList } from "@/lib/study-store";

export interface Mistake {
  id: string;
  key: string;
  from: "real" | "pairs";
  text: string;
  houses: number[];
  why?: string;
}

/** A saved miss whose question is no longer in the app is left out. */
export function mistakes(real: MissedList, pairs: MissedList, pairQuestions: PairQuestion[]): Mistake[] {
  return [
    ...Object.entries(real).flatMap(([key, m]): Mistake[] => {
      const q = REAL_QUESTIONS.find((x) => x.key === key && x.text === m.text) ?? REAL_QUESTIONS.find((x) => x.text === m.text);
      return q ? [{ id: `real:${key}`, key, from: "real", text: q.text, houses: [q.house, ...(q.also ?? [])], why: q.why }] : [];
    }),
    ...Object.entries(pairs).flatMap(([key, m]): Mistake[] => {
      const q = pairQuestions.find((x) => x.text === m.text);
      return q ? [{ id: `pairs:${key}`, key, from: "pairs", text: q.text, houses: [q.answer], why: q.detail }] : [];
    }),
  ];
}
