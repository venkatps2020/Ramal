import { MIX_GROUPS } from "@/lib/data/confusing-pairs";
import { shuffle } from "@/lib/house-quiz";

export interface PairQuestion {
  group: string;
  text: string;
  answer: number;
  detail?: string;
  /** The houses of this group, lowest first: the confusable choices. */
  choices: number[];
}

export const PAIRS_PER_QUIZ = 10;

/** Every topic, with the other houses of its group as the wrong choices. */
export function allPairQuestions(): PairQuestion[] {
  return MIX_GROUPS.flatMap((g) => {
    const choices = [...new Set(g.items.map((i) => i.house))].sort((a, b) => a - b);
    return g.items.map((i) => ({ group: g.name, text: i.text, answer: i.house, detail: i.detail, choices }));
  });
}

/** Ten questions: the missed ones first in line for a place, then random others, all in random order. */
export function makePairsQuiz(random: () => number = Math.random, missed: string[] = [], count = PAIRS_PER_QUIZ): PairQuestion[] {
  const all = shuffle(allPairQuestions(), random);
  const again = all.filter((q) => missed.includes(q.text));
  const fresh = all.filter((q) => !missed.includes(q.text));
  return shuffle([...again, ...fresh].slice(0, count), random);
}
