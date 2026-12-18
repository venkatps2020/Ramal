// Core domain types for the Ramal calculation engine.
// Mirrors the canonical schema in the master specification (Appendix A) at the
// type level; no database layer exists yet -- reference data ships as static
// modules under lib/data, matching Nameology's "no backend" methodology.

/** A single Ramal symbol: "-" (rekha / hidden) or "0" (bindu / revealed). */
export type Symbol = "-" | "0";

/** The four tattva positions of a figure, top to bottom: Fire, Air, Water, Earth. */
export type FigurePattern = [Symbol, Symbol, Symbol, Symbol];

export type AgamNirgam = "AGAM" | "NIRGAM";
export type FigureNature = "DAKHIL" | "KHARIJ" | "SABIT" | "MUNQALIB";

/** One of the 16 canonical Shakals, keyed 1-16 exactly as Stihir Kundali houses. */
export interface Figure {
  id: number;
  pattern: FigurePattern;
  sourceName: string;
  lord: string;
  auspiciousness: string;
  type: AgamNirgam;
  raashi: string;
  nature: FigureNature;
  meaning: string;
  gender: string;
  direction: string;
  element: string;
  /** Cross-reference into TIMING_BLOCKS. */
  timingNumber: number;
}

export interface TimingEntry {
  place: number;
  days: number;
  months: number;
  years: number;
}

export interface TimingBlock {
  timingNumber: number;
  originalHouse: number;
  shakalName: string;
  entries: TimingEntry[];
}

export interface HouseInterpretation {
  id: number;
  figureName: string;
  primaryTheme: string;
  directItems: string;
  expandedItems: string;
  healthBody: string;
  familyRelationships: string;
  moneyMaterial: string;
  workCareer: string;
  travelMovement: string;
  psychologicalSpiritual: string;
  specialDerived: string;
  primaryQuestionUse: string;
  secondarySupportingHouses: string;
}

/**
 * Raw Dhruvank Questions catalogue row. `dhruvankRaw` is preserved verbatim
 * as NEEDS_CONFIRMATION reference data only -- see "Dhruvank -- deferred" in
 * the project plan. It must never be read by the calculation engine.
 */
export interface QuestionMasterEntry {
  house: number;
  theme: string;
  text: string;
  dhruvankRaw: string | null;
}

export interface GlossaryTerm {
  term: string;
  meaning: string;
}

/** The 16-place Prashna Kundali, indexed by house number 1-16. */
export type PrashnaChart = Record<number, FigurePattern>;

export type AnswerStatus = "YES" | "NO" | "CANT_PREDICT_TODAY" | "CALCULATION_ERROR";

export interface FourFigureDraw {
  /** Figure IDs (1-16) for the four Mother Figures, in draw order. Repeats allowed. */
  figureIds: [number, number, number, number];
}

export interface PredictionInput {
  draw: FourFigureDraw;
  questionHouse: number;
  questionType: AgamNirgam;
  /**
   * How the result figure is formed. "AUTO" (default) follows the notes' standard rule: Target House + House 1,
   * except Houses 5 and 13-16 which are read directly (never +1). "ADD_H1" / "DIRECT" force one of the two for
   * houses that have both a standard and a Direct technique in the notes (e.g. Houses 3, 4, 6, 7, 8, 12).
   * House 5 is always Direct.
   */
  method?: "AUTO" | "ADD_H1" | "DIRECT";
  /**
   * Multi-house scenario formula (notes section 3.4, e.g. "H7 + H12 + H1"): the houses are added tier by tier in
   * order. Overrides `method`. `questionHouse` stays the primary house used for Sthan Bali.
   */
  formulaHouses?: number[];
  /** Re-cast with the Inqilab formulas (notes section 2.4) before judging -- the legal path when Place 1/15 is four-identical. */
  inqilab?: boolean;
  /**
   * Prediction!B8 equivalent. Note: this input has NO formula wiring
   * anywhere in the workbook (verified exhaustively -- zero cell references
   * it). When true, timing uses the PDF-sourced short-scale calculation
   * (see engines/short-timing.ts) instead of the Excel-verified long-scale
   * one. Defaults to false (the normal long-scale path).
   */
  shortTiming?: boolean;
}

export interface TraceStep {
  label: string;
  detail: string;
  inputs?: Record<string, unknown>;
  output?: unknown;
}

export interface TimingResult {
  /** The matched Sthir Kundali figure/house (1-16), or null in the near-impossible unavailable case. */
  sthirHouseId: number | null;
  timingNumber: number;
  matches: Array<{ place: number; days: number; months: number; years: number }>;
  totalDays: number;
  totalMonths: number;
  totalYears: number;
  /** True when no matching pattern was found in the Sthir Kundali at all (structurally near-impossible). */
  unavailable: boolean;
  /**
   * True when the result figure DID match a Sthir figure (unavailable is
   * false) but that pattern doesn't appear anywhere among this specific
   * chart's own 16 constructed places -- matches is empty, so
   * totalDays/Months/Years are all legitimately 0, but that reads as "no
   * wait at all" when it actually means "this method found no data".
   * Excel's own formula (Prediction!E60:G60, SUM over blanks) shows 0/0/0
   * here too -- this isn't a divergence from Excel, just a case worth
   * flagging distinctly in the UI so it isn't shown as a real answer.
   */
  noPlaceMatch: boolean;
}

export type QuickDurationUnit = "Day(s)" | "Week(s)" | "Month(s)" | "Year(s)" | "Minutes" | "Hours" | "";

/**
 * Prediction!B90:F91 -- a separate, simpler "quick unit + count" lookup,
 * gated by the Short Timing (Prediction!B8) flag, distinct from the
 * detailed Days/Months/Years engine in TimingResult above (which runs
 * unconditionally regardless of B8). See engines/quick-duration.ts for the
 * two confirmed source-workbook formula bugs this faithfully reproduces.
 */
export interface QuickDurationResult {
  mode: "NORMAL" | "SHORT";
  /** The matched Sthir house (1-16), or null if the result pattern matched nothing. */
  sthirHouseId: number | null;
  count: number | null;
  /** "" only when sthirHouseId is null (no pattern match at all -- structurally near-impossible). */
  unitLabel: QuickDurationUnit;
}

export interface InqilabStep {
  newHouse: number;
  a: number;
  b: number;
  aFigure: FigurePattern;
  bFigure: FigurePattern;
  result: FigurePattern;
  resultId: number;
}

export interface PredictionResult {
  status: AnswerStatus;
  /** Houses combined to form the result figure (e.g. [7, 1] or [13]). Empty when no judgement ran. */
  formulaHouses: number[];
  /** Mother Figures actually used -- differs from the drawn ones when Inqilab re-casting was applied. */
  motherFigureIds: [number, number, number, number];
  inqilabApplied: boolean;
  /** The first (blocked) chart, kept when Inqilab re-cast it; `chart` is then the re-cast chart. */
  originalChart?: PrashnaChart | null;
  /** How each new Mother Figure was formed: newHouse = H{a} + H{b} of the original chart. */
  inqilabSteps?: InqilabStep[];
  /** How the Yes/No was decided (absent when no judgement ran). See JudgementResult in engines/prediction.ts. */
  judgedBy?: "AGAM_NIRGAM" | "WITNESS";
  witnessQuality?: "SHUBH" | "ASHUBH" | "MODERATE" | null;
  /** Notes 9.1 grade for a direct witness-house read, shown instead of Yes/No. */
  witnessGrade?: "ROCK_SOLID" | "SHAKY_AVERAGE" | "AVERAGE" | null;
  sthanBali: boolean;
  questionHouseFigure: FigurePattern | null;
  house1Figure: FigurePattern | null;
  resultFigure: FigurePattern | null;
  timing: TimingResult | null;
  quickDuration: QuickDurationResult | null;
  chart: PrashnaChart | null;
  trace: TraceStep[];
}
