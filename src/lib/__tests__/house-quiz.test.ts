import { describe, it, expect } from "vitest";
import { makeHouseQuiz } from "@/lib/house-quiz";
import { HOUSE_RECALL } from "@/lib/data/cheat-sheet-recall";

const all = Array.from({ length: 12 }, (_, i) => i + 1);
const sorted = (n: number[]) => [...n].sort((a, b) => a - b);

describe("house quiz", () => {
  it("asks houses 1-12 once each, with one option per house taken from its own topics", () => {
    const quiz = makeHouseQuiz();
    expect(sorted(quiz.houses)).toEqual(all);
    expect(sorted(quiz.options.map((o) => o.house))).toEqual(all);
    expect(quiz.options.map((o) => o.letter).join("")).toBe("ABCDEFGHIJKL");
    for (const o of quiz.options) {
      const { topics } = HOUSE_RECALL[o.house - 1];
      const pairs = topics.flatMap((a) => topics.filter((b) => b !== a).map((b) => `${a}; ${b}`));
      expect(pairs).toContain(o.text);
    }
  });
  it("gives a different quiz for different random draws", () => {
    let seed = 1;
    const random = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
    expect(makeHouseQuiz(random)).not.toEqual(makeHouseQuiz(random));
  });
});
