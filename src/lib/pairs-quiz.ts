import { MIX_GROUPS } from "@/lib/data/confusing-pairs";
import { shuffle } from "@/lib/house-quiz";

export interface PairQuestion {
  group: string;
  text: string;
  answer: number;
  /** The houses of this group, lowest first: the confusable choices. */
  choices: number[];
}

export const PAIRS_PER_QUIZ = 10;

/** Every topic with exactly one house, with the other houses of its group as the wrong choices. */
export function allPairQuestions(): PairQuestion[] {
  return MIX_GROUPS.flatMap((g) => {
    const choices = [...new Set(g.items.filter((i) => i.houses.length === 1).map((i) => i.houses[0]))].sort((a, b) => a - b);
    return g.items
      .filter((i) => i.houses.length === 1)
      .map((i) => ({ group: g.name, text: i.text, answer: i.houses[0], choices }));
  });
}

export function makePairsQuiz(random: () => number = Math.random): PairQuestion[] {
  return shuffle(allPairQuestions(), random).slice(0, PAIRS_PER_QUIZ);
}
