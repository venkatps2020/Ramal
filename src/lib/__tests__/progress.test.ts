import { describe, it, expect } from "vitest";
import { addResults, weakHouses } from "@/lib/progress";
import { makeRealQuestion } from "@/lib/study";

const times = (house: number, right: boolean, n: number) => Array.from({ length: n }, () => ({ house, right }));

describe("progress", () => {
  it("adds up right and asked for each house", () => {
    expect(addResults({}, [...times(5, true, 2), ...times(5, false, 1)])).toEqual({ "5": { right: 2, asked: 3 } });
  });
  it("lists weak houses worst first, and only after enough tries", () => {
    const p = addResults({}, [...times(2, false, 2), ...times(5, true, 3), ...times(7, false, 3), ...times(9, true, 2), ...times(9, false, 2)]);
    expect(weakHouses(p)).toEqual([7, 9]);
  });
  it("asks only the chosen houses, without repeating a question in a round", () => {
    const asked: string[] = [];
    for (let i = 0; i < 10; i++) {
      const q = makeRealQuestion(Math.random, [], asked, [7, 9]);
      expect([7, 9]).toContain(q.house);
      expect(asked).not.toContain(q.key);
      asked.push(q.key);
    }
  });
});
