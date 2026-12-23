import { describe, it, expect } from "vitest";
import { allPairQuestions, makePairsQuiz, PAIRS_PER_QUIZ } from "@/lib/pairs-quiz";
import { MIX_GROUPS } from "@/lib/data/confusing-pairs";

describe("pairs quiz", () => {
  it("offers at least two choices, one of them the answer", () => {
    for (const q of allPairQuestions()) {
      expect(q.choices.length).toBeGreaterThan(1);
      expect(q.choices).toContain(q.answer);
    }
  });
  it("never asks a topic shared by two houses", () => {
    const shared = MIX_GROUPS.flatMap((g) => g.items).filter((i) => i.houses.length > 1).map((i) => i.text);
    expect(allPairQuestions().filter((q) => shared.includes(q.text))).toEqual([]);
  });
  it("asks ten different topics", () => {
    const quiz = makePairsQuiz();
    expect(new Set(quiz.map((q) => q.text)).size).toBe(PAIRS_PER_QUIZ);
  });
});
