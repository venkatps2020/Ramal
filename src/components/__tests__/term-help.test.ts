import { describe, it, expect } from "vitest";
import { findMatches } from "@/components/GlobalTermHelp";
import { AUTO_TERMS, PLAIN_TERMS } from "@/lib/data/plain-terms";

describe("word help", () => {
  it("finds Ramal words in order without overlaps", () => {
    const m = findMatches("Agam (incoming) and Nirgam; the Sthan Bali of the Mother Figures, Munqalib.");
    expect(m.map((x) => x.key)).toEqual(["Agam", "Nirgam", "Sthan Bali", "Mother Figures", "Munqalib"]);
  });
  it("every auto term has a plain meaning", () => {
    for (const [, key] of AUTO_TERMS) expect(PLAIN_TERMS[key], key).toBeTruthy();
  });
  it("ignores ordinary words", () => {
    expect(findMatches("Your house and your figure")).toEqual([]);
  });
});
