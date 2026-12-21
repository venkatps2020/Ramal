import { describe, it, expect } from "vitest";
import { NOTES_RANK } from "@/lib/data/figure-notes-rank";
import { FIGURES } from "@/lib/data/figures";

describe("notes rank column", () => {
  it("covers all 16 figures and ranks Nirgam 1 to 8 without repeats", () => {
    expect(Object.keys(NOTES_RANK)).toHaveLength(16);
    const nirgam = FIGURES.filter((f) => f.type === "NIRGAM").map((f) => NOTES_RANK[f.id]).sort((a, b) => a - b);
    expect(nirgam).toEqual([1, 2, 3, 4, 5, 6, 7, 8]);
  });
});
