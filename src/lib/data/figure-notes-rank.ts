// "Rank" column of the Sthir Kundali table in Ramal_Shastra_Notes_Final.docx (section 2.1), as printed.
// It orders the figures inside their own flow: Nirgam (outgoing) 1 Lahyan, 3, 10, 12, 5, 6, 13, 16 are ranked 1 to 8, and
// Agam (incoming) 2, 7, 11, 14, 4, 8, 9, 15 are ranked 1, 2, 3, 4, 4, 6, 7, 8. The notes print "4" for both Utpatul Dakhil
// and Jamaat and have no "5". The handwritten "Shakal Ranking.jpg" (Ramal Course notes) gives the same 16 ranks, including 4th for
// both, so the repeat is deliberate and kept as is.
export const NOTES_RANK: Record<number, number> = {
  1: 1,
  2: 1,
  3: 2,
  4: 4,
  5: 5,
  6: 6,
  7: 2,
  8: 6,
  9: 7,
  10: 3,
  11: 3,
  12: 4,
  13: 7,
  14: 4,
  15: 8,
  16: 8,
};
