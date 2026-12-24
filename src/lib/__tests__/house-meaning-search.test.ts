import { describe, it, expect } from "vitest";
import { searchHouseMeanings } from "@/lib/house-meaning-search";

const ids = (q: string) => searchHouseMeanings(q).map((r) => r.house.id);

describe("house meanings search", () => {
  it("puts the house whose topic names the word first", () => {
    expect(ids("father")[0]).toBe(4);
    expect(ids("job")[0]).toBe(10);
    expect(ids("loan").slice(0, 2)).toEqual([2, 6]);
  });
  it("lists all twelve for an empty box and none for nonsense", () => {
    expect(ids("")).toHaveLength(12);
    expect(ids("zzzz")).toEqual([]);
  });
  it("returns the lines that contain the word", () => {
    const top = searchHouseMeanings("Loan")[0];
    const lines = top.matches.flatMap((g) => g.lines);
    expect(lines.length).toBeGreaterThan(0);
    for (const line of lines) expect(line.toLowerCase()).toContain("loan");
  });
});
