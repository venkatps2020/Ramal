import { HOUSE_RECALL } from "@/lib/data/cheat-sheet-recall";

export interface QuizOption {
  /** The house this option belongs to (the correct answer). */
  house: number;
  letter: string;
  text: string;
}

export interface HouseQuiz {
  /** Houses 1-12 in the order they are asked. */
  houses: number[];
  options: QuizOption[];
}

export function shuffle<T>(items: T[], random: () => number): T[] {
  const out = [...items];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** A fresh match-the-following: Houses 1-12 shuffled, each with one option made of two of its topics. */
export function makeHouseQuiz(random: () => number = Math.random): HouseQuiz {
  const areas = HOUSE_RECALL.filter((r) => r.house <= 12);
  const houses = shuffle(areas.map((r) => r.house), random);
  const options = shuffle(areas, random).map((r, i) => ({
    house: r.house,
    letter: String.fromCharCode(65 + i),
    text: shuffle(r.topics, random).slice(0, 2).join("; "),
  }));
  return { houses, options };
}
