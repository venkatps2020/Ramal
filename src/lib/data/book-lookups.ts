// Figure-by-figure lookup tables for four guided procedures, keyed by figure id (Sthir order 1-16).
//
// Source order: Ramal_Shastra_Notes_Final.docx first (the "Classical Prashna Samooh Rules" Q&A in each house
// section); the Final Ramal book (09.10.2026) only fills the gaps the notes leave. Every gap and every misprint is
// listed in the `gaps` notes below and in docs/source-checks.md.

export interface LookupEntry {
  text: string;
  /** Where the entry comes from. */
  source: string;
}

const NOTES_COLOUR = "Notes 7.3.6, House 11 Q3";
const BOOK_COLOUR = "Final Ramal book p. 347 (the notes' list stops at Utpatul Dakhil)";

/** Lucky colour: the figure in House 11 (notes 7.3.6 Q3 "Which color is lucky for me?"). */
export const LUCKY_COLOUR: Record<number, LookupEntry> = {
  1: { text: "Yellow", source: NOTES_COLOUR },
  2: { text: "Red", source: NOTES_COLOUR },
  3: { text: "Orange", source: NOTES_COLOUR },
  4: { text: "Green", source: NOTES_COLOUR },
  5: { text: "White", source: NOTES_COLOUR },
  6: { text: "Black", source: NOTES_COLOUR },
  7: { text: "Black", source: NOTES_COLOUR },
  8: { text: "Red", source: NOTES_COLOUR },
  9: { text: "White", source: NOTES_COLOUR },
  10: { text: "Dark red", source: NOTES_COLOUR },
  11: { text: "Yellow", source: NOTES_COLOUR },
  12: { text: "Blue", source: NOTES_COLOUR },
  13: { text: "Pink", source: NOTES_COLOUR },
  14: { text: "White", source: NOTES_COLOUR },
  15: { text: "Green", source: BOOK_COLOUR },
  16: { text: "White", source: BOOK_COLOUR },
};

const NOTES_DEITY = "Notes 5.2.7, House 5 Q14";

/**
 * Deity to worship (Upasana / Ishta Devta): the figure in House 5 (notes 5.2.7 Q14 "Which deities should I worship?",
 * same table as Final book pp. 330-331). The notes and the book both say the family's traditional worship comes first.
 */
export const DEITY: Record<number, LookupEntry> = {
  1: {
    text: "Lord Dattatreya, or an accomplished saint or yogi (such as Sant Kabir, Sant Tulsidas, Sant Ramdas, Sant Tembe Swami, Sant Dnyaneshwar Maharaj or Narasimha Saraswati)",
    source: NOTES_DEITY,
  },
  2: { text: "Lord Vishnu or Lord Ram", source: NOTES_DEITY },
  3: { text: "Lord Hanuman (son of the Wind)", source: NOTES_DEITY },
  4: { text: "Lord Balaji (Venkateswara)", source: NOTES_DEITY },
  5: { text: "the Goddess (Devi)", source: NOTES_DEITY },
  6: { text: "Lord Shani (Saturn)", source: NOTES_DEITY },
  7: { text: "Lord Hanuman", source: NOTES_DEITY },
  8: { text: "Lord Ganesha", source: NOTES_DEITY },
  9: { text: "Lord Shivashankar (Shiva)", source: NOTES_DEITY },
  10: { text: "Lord Krishna", source: NOTES_DEITY },
  11: { text: "Lord Dattatreya or an incarnate saint", source: NOTES_DEITY },
  12: {
    text: "Lord Hanuman",
    source:
      "Final Ramal book p. 330. The notes skip Utpatul Kharij; the book's line in the Utpatul Kharij position (between Nusratul Dakhil and Naki) names Hanumanji, though it is printed with the label Utpatul Dakhil",
  },
  13: { text: "Lord Ganesha", source: NOTES_DEITY },
  14: { text: "the Goddess (Devi), or Lord Hanuman", source: `${NOTES_DEITY} (Final book p. 331 gives Devi alone)` },
  15: { text: "Lord Vishnu", source: NOTES_DEITY },
  16: { text: "Lord Shivashankar (Shiva)", source: NOTES_DEITY },
};

const NOTES_DAY = "Notes 5.3.6, House 9 Q8 (same list in Final book p. 341)";

/** How today will go: H9 + H1 (notes 5.3.6 Q8 "How will today go?"). Both sources print the children line under Jamaat; by owner ruling (2026-12-22) it is read as Farha (#5), so Jamaat (#4) has no line. */
export const DAILY: Record<number, LookupEntry> = {
  1: { text: "Investing money somewhere will be profitable.", source: NOTES_DAY },
  2: { text: "The day will be great; there will be financial gain.", source: NOTES_DAY },
  3: { text: "A bad day; misunderstandings and quarrels with relatives.", source: NOTES_DAY },
  5: { text: "Happiness from children; chances of fun and entertainment.", source: `${NOTES_DAY}; printed under Jamaat in both sources, read as Farha by owner ruling 2026-12-22` },
  6: { text: "There will be minor irritation, but it is an excellent day for business.", source: NOTES_DAY },
  7: { text: "You will face some struggle, but you will enjoy marital happiness.", source: NOTES_DAY },
  8: { text: "A troublesome, distressing day.", source: NOTES_DAY },
  9: { text: "A lucky day; participation in religious activities.", source: NOTES_DAY },
  10: { text: "Profitable for jobs and business.", source: NOTES_DAY },
  11: { text: "Beneficial from every angle; gains from friends.", source: NOTES_DAY },
  12: { text: "A day of commotion and expenses; inclination toward spirituality.", source: NOTES_DAY },
  13: { text: "It will be a troublesome, painful day.", source: NOTES_DAY },
  14: { text: "A financially and mentally auspicious day.", source: NOTES_DAY },
  15: { text: "Nothing will change; neither gain nor loss.", source: NOTES_DAY },
  16: { text: "A mentally joyful and happy day.", source: NOTES_DAY },
};
export const DAILY_JAMAAT_GAP =
  "The notes (5.3.6 Q8) and the Final book (p. 341) print one line for Jamaat (\"happiness from children\"); by owner ruling (2026-12-22) that line is read as Farha's, so Jamaat has no line of its own.";

/** New Year: H1 + H9 (notes 5.3.6 Q9 "How will the New Year go?", same rule in Final book p. 341). */
export const YEAR_GOOD = [1, 2, 5, 9, 10, 11, 14, 16];
export const YEAR_AVERAGE = [4, 15];
export const YEAR_SOURCE = "Notes 5.3.6, House 9 Q9 (same rule in Final book p. 341)";
export function yearReading(id: number): { grade: "GOOD" | "AVERAGE" | "NOT_AS_WISHED"; text: string } {
  if (YEAR_GOOD.includes(id)) return { grade: "GOOD", text: "The year will go very well." };
  if (YEAR_AVERAGE.includes(id)) return { grade: "AVERAGE", text: "The year will be average." };
  return { grade: "NOT_AS_WISHED", text: "The year will not go as you wish." };
}

/** Classical superiority rank (notes Sthir Kundali table, "Rank" column; 1 = highest). Used only to break ties. */
export const SUPERIORITY_RANK: Record<number, number> = {
  1: 1, 2: 1, 3: 2, 4: 4, 5: 5, 6: 6, 7: 2, 8: 6, 9: 7, 10: 3, 11: 3, 12: 4, 13: 7, 14: 4, 15: 8, 16: 8,
};

/** The Sthir Kundali auspiciousness scale, best first. */
export const GRADE_ORDER = [
  "Extremely Auspicious",
  "Auspicious",
  "Moderately Auspicious",
  "Moderate",
  "Moderately Inauspicious",
  "Inauspicious",
  "Extremely Inauspicious",
] as const;
