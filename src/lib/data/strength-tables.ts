// Strength-layer tables (Phase 4), hand-encoded from Ramal_Shastra_Notes_Final.docx chapter 2 and section 11.8, and
// compared with the Final Ramal book (pp. 272-279, 315-316). Where they differ the Final book is followed (owner ruling
// 2026-12-21); the differences are listed here and in docs/source-checks.md section 7.
export type Element = "Fire" | "Air" | "Water" | "Earth";

/** Notes 2.6.2 / 2.5 (same as Final book p. 316): friendship, enmity and moderate friendship among the elements. */
export const ELEMENT_RELATION: Record<Element, { friend: Element; enemy: Element; moderate: Element }> = {
  Fire: { friend: "Air", enemy: "Water", moderate: "Earth" },
  Air: { friend: "Fire", enemy: "Earth", moderate: "Water" },
  Water: { friend: "Earth", enemy: "Fire", moderate: "Air" },
  Earth: { friend: "Water", enemy: "Air", moderate: "Fire" },
};

/**
 * Element of each house, by trikona: the Final book p. 316 (the authority) and the notes' 2.6.2 worked example. Fire 1, 5,
 * 9, 13; Water 3, 7, 11, 15; Earth 4, 8, 12, 16; Air, by elimination, 2, 6, 10, 14. Owner ruling 2026-12-21: the book is
 * authentic, so this is the scheme used.
 */
export const HOUSE_ELEMENT: Record<number, Element> = {
  1: "Fire", 5: "Fire", 9: "Fire", 13: "Fire",
  2: "Air", 6: "Air", 10: "Air", 14: "Air",
  3: "Water", 7: "Water", 11: "Water", 15: "Water",
  4: "Earth", 8: "Earth", 12: "Earth", 16: "Earth",
};
/**
 * The other scheme, notes 2.6 ("Fire Houses 1, 3, 10, 12; Air 5, 8, 14, 15; Water 9, 11, 13, 16; Earth 2, 4, 6, 7") and
 * the 2.11 master table: the element of the house's own Sthir figure. Not used for grading; shown as a second reading.
 */
export const HOUSE_ELEMENT_NOTES: Record<number, Element> = {
  1: "Fire", 3: "Fire", 10: "Fire", 12: "Fire",
  5: "Air", 8: "Air", 14: "Air", 15: "Air",
  9: "Water", 11: "Water", 13: "Water", 16: "Water",
  2: "Earth", 4: "Earth", 6: "Earth", 7: "Earth",
};

/**
 * Avdah / Tamtam row chart, notes 2.7 and 2.7.1 (= Final book pp. 272-273). Positions 1-16 are the figures in binary
 * order of their dots (position = 1 + sum of 2^row for each dot; all lines = 16). Life status: Alive (active, able to
 * deliver results), Dead (inactive / blocked), Doubtful. `result` is the table's own Result row.
 */
export type LifeStatus = "Alive" | "Dead" | "Doubtful";
export const AVDAH: Record<number, { status: LifeStatus; result: string }> = {
  1: { status: "Alive", result: "Auspicious" },
  2: { status: "Dead", result: "Inauspicious" },
  3: { status: "Alive", result: "Auspicious" },
  4: { status: "Alive", result: "Auspicious" },
  5: { status: "Dead", result: "Inauspicious" },
  6: { status: "Doubtful", result: "Neutral / inauspicious" },
  7: { status: "Dead", result: "Inauspicious" },
  8: { status: "Dead", result: "Inauspicious" },
  9: { status: "Dead", result: "Inauspicious" },
  10: { status: "Alive", result: "Auspicious" },
  11: { status: "Alive", result: "Auspicious" },
  12: { status: "Alive", result: "Inauspicious" },
  13: { status: "Dead", result: "Auspicious" },
  14: { status: "Alive", result: "Auspicious" },
  15: { status: "Alive", result: "Neutral" },
  16: { status: "Doubtful", result: "Neutral" },
};
export const AVDAH_BOOK_NOTE =
  "The Final book's Avdah table (p. 272) prints position 9 (Ukla) as auspicious, but the book's own Sthir Kundali (p. 97) and the notes give Ukla as extremely inauspicious, so inauspicious is used. Both sources agree on every life status.";

/** Avdah position of a pattern ("0" = dot). */
export function avdahPosition(p: readonly string[]): number {
  const v = p.reduce((acc, s, i) => acc + (s === "0" ? 1 << i : 0), 0);
  return v === 0 ? 16 : v;
}

/**
 * Notes 2.9: for each Avdah position, the one pattern that is its Friend, Enemy and Neutral counterpart (written top to
 * bottom, "0" = dot). Used to compare two figures, e.g. the querent's (House 1) with the other party's (House 7).
 * Three cells follow the Final book p. 279 (owner ruling 2026-12-21: the book is authentic): Friend of 7 is 00-0 (notes
 * 0--0), Friend of 8 is --00 (notes -000), Neutral of 4 is -00- (notes -000).
 */
export const AVDAH_RELATION: Record<number, { friend: string; enemy: string; neutral: string }> = {
  1: { friend: "-0--", enemy: "--0-", neutral: "---0" },
  2: { friend: "00--", enemy: "---0", neutral: "--0-" },
  3: { friend: "-000", enemy: "--0-", neutral: "---0" },
  4: { friend: "---0", enemy: "0-0-", neutral: "-00-" },
  5: { friend: "-00-", enemy: "--00", neutral: "---0" },
  6: { friend: "000-", enemy: "---0", neutral: "--00" },
  7: { friend: "00-0", enemy: "--00", neutral: "---0" },
  8: { friend: "--00", enemy: "00-0", neutral: "0---" },
  9: { friend: "--00", enemy: "00-0", neutral: "0---" },
  10: { friend: "--00", enemy: "00-0", neutral: "0---" },
  11: { friend: "0---", enemy: "----", neutral: "--0-" },
  12: { friend: "----", enemy: "0---", neutral: "-000" },
  13: { friend: "----", enemy: "0---", neutral: "-000" },
  14: { friend: "0---", enemy: "----", neutral: "0000" },
  15: { friend: "----", enemy: "0---", neutral: "-0--" },
  16: { friend: "--0-", enemy: "-0--", neutral: "0---" },
};

/** Notes 2.12: Mukabil Drishti, the house 7 places away (houses 1-12). */
export function aspectingHouse(h: number): number | null {
  if (h < 1 || h > 12) return null;
  return ((h + 5) % 12) + 1;
}
