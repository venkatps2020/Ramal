import { describe, it, expect } from "vitest";
import { updateMissed } from "@/lib/study-store";
import { allPairQuestions, makePairsQuiz, PAIRS_PER_QUIZ } from "@/lib/pairs-quiz";
import { makeHouseQuiz } from "@/lib/house-quiz";

const result = (right: boolean) => [{ key: "a", text: "A", right }];

describe("missed questions", () => {
  it("keeps a missed question until it is answered right twice", () => {
    const missed = updateMissed({}, result(false));
    const once = updateMissed(missed, result(true));
    expect(once.a.left).toBe(1);
    expect(updateMissed(once, result(true))).toEqual({});
    expect(updateMissed(once, result(false)).a.left).toBe(2);
  });
  it("does not record a question answered right the first time", () => {
    expect(updateMissed({}, result(true))).toEqual({});
  });
  it("asks every missed pair question again", () => {
    const missed = allPairQuestions().slice(-4).map((q) => q.text);
    const asked = makePairsQuiz(Math.random, missed).map((q) => q.text);
    expect(asked).toHaveLength(PAIRS_PER_QUIZ);
    expect(asked).toEqual(expect.arrayContaining(missed));
  });
  it("asks a missed house first, with the same wording", () => {
    const quiz = makeHouseQuiz(Math.random, { "7": { left: 2, text: "Divorce, second marriage; Business partner" } });
    expect(quiz.houses[0]).toBe(7);
    expect(quiz.options.find((o) => o.house === 7)!.text).toBe("Divorce, second marriage; Business partner");
  });
});
