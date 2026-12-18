export interface FirstFigureText {
  shakunavali: string[];
  prashnavali: string[];
  takeaway: string;
}
export interface QuickMethodsData {
  /** Figure id 1-16 -> notes 11.9 readings. */
  first: Record<string, FirstFigureText>;
  conflictRule: string;
  /** Figure id -> ruling planet as given in notes 11.10's own table. */
  chakravaliLord: Record<string, string>;
  chakravaliIntro: string;
  /** Planet ("Sun", "Moon", ..., "Rahu or Ketu") -> notes 11.10 text. */
  planetText: Record<string, string>;
  timingNote: string;
  /** Weekday -> 5th weekday (night-time alternative). */
  fifthDay: Record<string, string>;
  mantra: string;
  /** 11-55 -> guidance (notes 11.11.1). */
  gridAnswers: Record<string, string>;
  /** 18 topics, answers for remainders 1-9 (notes 11.11.3). */
  topics: Array<{ no: number; topic: string; answers: string[] }>;
  /** Four 3x3 yantras (notes Figure 11.9). */
  yantras: number[][][];
  /** Notes 2.8 Sopan Chakra: steps 1-8 per base element (patterns top to bottom, "0" = dot). Reference only. */
  sopan: Array<{ element: string; steps: string[] }>;
  /** Column patterns (top to bottom, "0" = dot) of the Vijadah chart (notes 2.10). */
  vijadahFaces: string[];
  /** vijadah[place - 1][face column] */
  vijadah: number[][];
  shodashi: {
    questions: Record<string, string>;
    /** The 16 vowels in chart order (Roman). */
    vowels: string[];
    /** Figure id at each of the chart's 16 positions. */
    sequence: number[];
    /** vowel -> figure id -> answer. */
    answers: Record<string, Record<string, string>>;
  };
}
