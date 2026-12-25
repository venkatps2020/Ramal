import { describe, it, expect } from "vitest";
import { findHouses, mixGroupFor } from "@/lib/house-finder";

const houses = (q: string) => findHouses(q).houses.map((h) => h.house);

describe("house finder", () => {
  it("offers both readings of a marriage alliance", () => {
    const r = findHouses("Will this marriage alliance go through?");
    expect(r.houses.map((h) => h.house)).toEqual(expect.arrayContaining([2, 7]));
    expect(r.groups.map((g) => g.name)).toContain("Marriage alliance");
  });
  it("finds everyday matters", () => {
    expect(houses("Will I get the job?")[0]).toBe(10);
    expect(houses("Will my visa for foreign travel come?")[0]).toBe(12);
    expect(houses("Who stole my gold chain?")).toContain(7);
    expect(houses("Will it rain tomorrow?")[0]).toBe(5);
  });
  it("says so when nothing matches", () => {
    expect(findHouses("").houses).toEqual([]);
    expect(findHouses("zzzz qqqq").houses).toEqual([]);
  });
  it("picks the group that separates two houses only when it fits the question", () => {
    expect(mixGroupFor("They have seen us for the marriage match and delayed replying", 2, 7)?.name).toBe("Marriage alliance");
    expect(mixGroupFor("Will it rain?", 5, 10)?.name).toBe("Rain and crops");
    expect(mixGroupFor("Will my knee heal?", 5, 10)).toBeUndefined();
  });
});
