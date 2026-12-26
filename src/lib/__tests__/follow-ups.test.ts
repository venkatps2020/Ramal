import { describe, expect, it } from "vitest";
import { ALL_QUESTIONS } from "@/lib/data/all-questions";
import { FOLLOW_UPS } from "@/lib/data/follow-ups";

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
      const q = ALL_QUESTIONS.find((x) => `${x.house}.${x.no}` === key)!;
      if (!f.follow || f.answer) continue;
      expect(q.house === f.house && q.type === f.followType && (q.method === "DIRECT") === Boolean(f.direct), key).toBe(false);
    }
  });
});
