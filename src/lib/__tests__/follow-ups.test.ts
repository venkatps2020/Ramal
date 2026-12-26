import { describe, expect, it } from "vitest";
import { ALL_QUESTIONS } from "@/lib/data/all-questions";
import { FOLLOW_UPS } from "@/lib/data/follow-ups";
import { bookRule } from "@/lib/book-questions";
import { formulaFor } from "@/lib/engines/prediction";
import { INDEX } from "@/lib/question-index";

describe("follow-up questions", () => {
  it("each belongs to a question that now asks only its first part", () => {
    for (const [key, f] of Object.entries(FOLLOW_UPS)) {
      const q = ALL_QUESTIONS.find((x) => `${x.house}.${x.no}` === key);
      expect(q?.question.startsWith(f.first), key).toBe(true);
      expect(q?.type, key).toBe(f.type);
    }
    expect(Object.keys(FOLLOW_UPS).length).toBe(37);
  });

  it("none can only repeat the first answer", () => {
    for (const [key, f] of Object.entries(FOLLOW_UPS)) {
      if (f.answer || f.book) continue;
      const first = INDEX.find((e) => e.id === `q${key}`)!.setup;
      const firstHouses = formulaFor(first.house, first.method, first.formulaHouses ?? undefined);
      const followHouses = formulaFor(f.house, f.direct ? "DIRECT" : "ADD_H1");
      expect(first.type === f.followType && firstHouses.join() === followHouses.join(), key).toBe(false);
    }
  });

  it("book-rule follow-ups name a rule that exists", () => {
    for (const f of Object.values(FOLLOW_UPS)) if (f.book) expect(bookRule(`book:${f.book}`), f.book).not.toBeNull();
  });
});
