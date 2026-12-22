// Types for data generated from Ramal_Shastra_Notes_Final.docx (see scripts/extract-notes.py).

/** How a consultation question is computed. ADD_H1 = target house + House 1; DIRECT = target house read on its own. */
export type QuestionMethod = "ADD_H1" | "DIRECT";

export interface NotesQuestion {
  /** House 1-16 whose bank the question belongs to. */
  house: number;
  /** Position 1-50 inside that house's bank. */
  no: number;
  topic: string;
  question: string;
  /** The notes' own "Aagam / Nirgam & Rule" cell, verbatim. */
  rule: string;
  /** Aagam/Nirgam framing taken from the rule cell (AGAM when the cell names neither). */
  type: "AGAM" | "NIRGAM";
  method: QuestionMethod;
  /** True when the rule cell names both Aagam and Nirgam framings. */
  dualType: boolean;
  /** Present when the rule needs a guided procedure beyond the standard add/direct read. */
  note: string | null;
  /** True for questions added beyond the book and notes (extra-questions.ts). */
  extra?: boolean;
}

export interface ScenarioFormula {
  method: "ADD" | "DIRECT";
  /** Houses combined in order with tier-by-tier addition (ADD) or the single house read directly (DIRECT). */
  houses: number[];
}

export interface NotesScenario {
  scenario: string;
  house: number;
  rule: string;
  witness: string;
  final: string;
  /** Null when the rule text is a guided procedure rather than a plain sum. */
  formula: ScenarioFormula | null;
}

export interface NotesRelationship {
  no: number;
  relation: string;
  steps: string;
  targetHouse: number;
  plusH1: boolean;
  targetNote: string;
}

export interface NotesWitnessHouse {
  house: number;
  heading: string;
  patternPlanetNature: string;
  /** Houses this witness confirms, e.g. [1, 5, 9] for House 13. */
  supports: number[];
  supportsLabel: string;
  usage: string;
}
