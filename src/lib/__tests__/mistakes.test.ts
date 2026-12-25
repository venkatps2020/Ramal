import { describe, it, expect } from "vitest";
import { mistakes } from "@/lib/mistakes";
import { allPairQuestions } from "@/lib/pairs-quiz";
import { REAL_QUESTIONS } from "@/lib/study";

describe("my mistakes", () => {
  it("lists saved misses with their houses and skips questions that are gone", () => {
    const q = REAL_QUESTIONS[0];
    const p = allPairQuestions()[0];
    const rows = mistakes(
      { [q.key]: { left: 2, text: q.text }, "x.1": { left: 2, text: "An old question" } },
      { [p.text]: { left: 1, text: p.text } },
      allPairQuestions()
    );
    expect(rows.map((r) => r.from)).toEqual(["real", "pairs"]);
    expect(rows[0].houses[0]).toBe(q.house);
    expect(rows[1].houses).toEqual([p.answer]);
  });
});
