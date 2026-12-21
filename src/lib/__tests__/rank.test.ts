import { describe, it, expect } from "vitest";
import { auspiciousnessRank } from "@/lib/data/figures";

describe("auspiciousness rank", () => {
  it("ties share a rank and the best level is 1", () => {
    for (const id of [1, 9, 11, 16]) expect(auspiciousnessRank(id)).toBe(1);
    for (const id of [2, 10]) expect(auspiciousnessRank(id)).toBe(5);
    expect(auspiciousnessRank(7)).toBe(13);
    for (const id of [3, 6, 12]) expect(auspiciousnessRank(id)).toBe(14);
  });
});
