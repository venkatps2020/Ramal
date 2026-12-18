import { describe, it, expect } from "vitest";
import { castByCircles, castByLastDigits, castByNumbers, patternToFigureId, remainderCard } from "@/lib/engines/casting";
import { FIGURES } from "@/lib/data/figures";

// Worked examples are taken verbatim from Ramal_Shastra_Notes_Final.docx section 2.3.
describe("Method 3: four numbers mod 16", () => {
  it("reproduces the notes' worked example (25, 17, 19, 66 -> cards 9, 1, 3, 2)", () => {
    expect(castByNumbers([25, 17, 19, 66])).toEqual([9, 1, 3, 2]);
  });
  it("assigns Card 16 to an exact multiple of 16", () => {
    for (const n of [16, 32, 48, 64, 80, 96]) expect(remainderCard(n)).toBe(16);
  });
  it("rejects non-positive and non-integer input", () => {
    expect(() => remainderCard(0)).toThrow();
    expect(() => remainderCard(2.5)).toThrow();
  });
});

describe("Method 4: units-digit odd/even", () => {
  it("reproduces the notes' worked example (H1-H4 -> cards 3, 2, 9, 5)", () => {
    const nums = [47, 82, 19, 304, 12, 55, 68, 91, 76, 40, 23, 88, 13, 29, 44, 57];
    expect(castByLastDigits(nums)).toEqual([3, 2, 9, 5]);
  });
  it("needs exactly 16 numbers", () => {
    expect(() => castByLastDigits([1, 2, 3])).toThrow();
  });
});

describe("Method 5: four-circle zero count", () => {
  it("reproduces the notes' worked example (19, 20, 20, 23 zeros -> cards 10, 13, 15, 14)", () => {
    expect(castByCircles([19, 20, 20, 23])).toEqual([10, 13, 15, 14]);
  });
  it("wraps above 16 (27 zeros in circle 4 -> card 2)", () => {
    expect(castByCircles([4, 7, 12, 27])).toEqual([7, 7, 7, 2]);
  });
});

describe("patternToFigureId", () => {
  it("round-trips every Sthir figure", () => {
    for (const f of FIGURES) expect(patternToFigureId(f.pattern)).toBe(f.id);
  });
});
