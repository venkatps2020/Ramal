// Types for Ramal Jyotish Sangraha data (see scripts/extract-sangraha.py).

export interface SangrahaQuestion {
  /** 1-31. */
  no: number;
  /** "Wealth (Dhan)" style title. */
  topic: string;
  /** "Wealth" without the transliteration. */
  shortName: string;
  fullQuestion: string;
}

/** One of the 128 Prastar charts, identified by the figures in Places 13, 14 and 15 of the Prashna Kundali. */
export interface Prastar {
  number: number;
  /** Four-symbol patterns, top to bottom, "0" = bindu, "-" = rekha. fig13 + fig14 = fig15. */
  fig13: string;
  fig14: string;
  fig15: string;
  /** Book page range (as printed in the source workbook). */
  bookPages: [number, number] | null;
  /** 31 answers, index 0 = question 1. */
  answers: string[];
}
