import { describe, it, expect } from "vitest";
import { allPairQuestions, makePairsQuiz, PAIRS_PER_QUIZ } from "@/lib/pairs-quiz";

describe("pairs quiz", () => {
  it("offers at least two choices, one of them the answer", () => {
    for (const q of allPairQuestions()) {
      expect(q.choices.length).toBeGreaterThan(1);
      expect(q.choices).toContain(q.answer);
    }
  });
  it("never repeats a topic", () => {
    const texts = allPairQuestions().map((q) => q.text);
    expect(new Set(texts).size).toBe(texts.length);
  });
  it("asks ten different topics", () => {
    const quiz = makePairsQuiz();
    expect(new Set(quiz.map((q) => q.text)).size).toBe(PAIRS_PER_QUIZ);
  });
});
