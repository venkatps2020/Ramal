import { describe, it, expect } from "vitest";
import { currentStreak, finishDay, makeReverseRound, makeRealQuestion, REAL_QUESTIONS } from "@/lib/study";
import { HOUSE_RECALL } from "@/lib/data/cheat-sheet-recall";

describe("daily five streak", () => {
  const day = (d: number) => new Date(2026, 11, d);
  it("grows on consecutive days, once a day, and restarts after a gap", () => {
    const one = finishDay({}, day(30));
    expect(finishDay(one, day(30)).streak).toBe(1);
    const two = finishDay(one, day(31));
    expect(two.streak).toBe(2);
    expect(finishDay(two, new Date(2027, 0, 1)).streak).toBe(3);
    expect(finishDay(two, new Date(2027, 0, 5)).streak).toBe(1);
    expect(currentStreak(two, new Date(2027, 0, 1))).toEqual({ streak: 2, doneToday: false });
    expect(currentStreak(two, new Date(2027, 0, 2)).streak).toBe(0);
  });
});

describe("reverse quiz", () => {
  it("offers eight different topics, marked right only when they belong to the house", () => {
    for (let i = 0; i < 200; i++) {
      const r = makeReverseRound();
      expect(new Set(r.options.map((o) => o.text)).size).toBe(8);
      for (const o of r.options) expect(HOUSE_RECALL[r.house - 1].topics.includes(o.text)).toBe(o.right);
    }
  });
  it("brings a missed house back, but not twice running", () => {
    expect(makeReverseRound(Math.random, [6]).house).toBe(6);
    expect(makeReverseRound(Math.random, [6], 6).house).not.toBe(6);
  });
});

describe("real questions", () => {
  it("accepts House 3 or 6 for hiring staff, and only for that", () => {
    const either = REAL_QUESTIONS.filter((q) => (q.house === 3 && q.also?.includes(6)) || (q.house === 6 && q.also?.includes(3)));
    expect(either.map((q) => q.key)).toEqual(expect.arrayContaining(["3.5", "3.26", "3.38", "3.44"]));
    expect(either.some((q) => q.house === 6)).toBe(true);
    for (const q of either) expect(q.text).not.toMatch(/abscond|runaway|ran away|left without|theft/i);
  });

  it("never names the house in the wording", () => {
    expect(REAL_QUESTIONS.length).toBeGreaterThan(400);
    for (const q of REAL_QUESTIONS) expect(q.text).not.toMatch(/house/i);
    expect(makeRealQuestion().house).toBeLessThanOrEqual(12);
  });
  it("does not repeat a question until the others have been asked", () => {
    const seen: string[] = [];
    for (let i = 0; i < REAL_QUESTIONS.length; i++) seen.push(makeRealQuestion(Math.random, [], [], undefined, seen).key);
    expect(new Set(seen).size).toBe(REAL_QUESTIONS.length);
    expect(new Set(REAL_QUESTIONS.map((q) => q.key)).size).toBe(REAL_QUESTIONS.length);
  });
  it("describes each answer by the question's own subject", () => {
    expect(REAL_QUESTIONS.find((q) => q.key === "5.29")!.subject).toBe("Rainfall & Water Body Replenishment Forecast");
    for (const q of REAL_QUESTIONS) {
      expect(q.subject, q.key).not.toBe("");
      expect(q.subject, q.key).not.toMatch(/\bH\d|\d(st|nd|rd|th)\b/);
    }
  });
  it("comments on each question, and adds practice questions for every house", () => {
    for (const q of REAL_QUESTIONS) expect(q.why, q.key).toBeTruthy();
    for (let h = 1; h <= 12; h++) expect(REAL_QUESTIONS.filter((q) => q.added && q.house === h).length, `House ${h}`).toBeGreaterThanOrEqual(8);
    expect(REAL_QUESTIONS.find((q) => q.key === "5.29")!.why).toContain("rain");
  });
});
