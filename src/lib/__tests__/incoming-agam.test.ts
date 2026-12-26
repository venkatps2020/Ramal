import { describe, expect, it } from "vitest";
import { ALL_QUESTIONS } from "@/lib/data/all-questions";

describe("incoming questions", () => {
  it("start on Agam, and still ask for the right thing", () => {
    const type = (key: string) => ALL_QUESTIONS.find((q) => `${q.house}.${q.no}` === key)!.type;
    for (const k of ["2.43", "4.39", "8.37", "12.4", "12.5", "12.21", "12.22", "3.24", "6.11", "6.14", "6.41", "8.19", "10.5", "10.16"]) expect(type(k), k).toBe("AGAM");
    // Outgoing questions are left alone.
    for (const k of ["6.1", "12.3", "12.7", "4.27", "4.4"]) expect(type(k), k).toBe("NIRGAM");
  });
});

describe("types changed after the check across all questions", () => {
  it("going out is Nirgam; coming back or gained is Agam", () => {
    const type = (k: string) => ALL_QUESTIONS.find((q) => `${q.house}.${q.no}` === k)?.type;
    expect(["9.29", "9.28", "12.51", "11.31"].map(type)).toEqual(["NIRGAM", "NIRGAM", "NIRGAM", "NIRGAM"]);
    expect(["3.40", "10.42", "12.14", "12.38"].map(type)).toEqual(["AGAM", "AGAM", "AGAM", "AGAM"]);
  });
});
