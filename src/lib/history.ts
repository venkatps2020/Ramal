// Prediction history, client-side only -- mirrors Nameology's localStorage
// analysis-history pattern. No backend, no database (see project plan).
"use client";

import type { AgamNirgam, AnswerStatus } from "@/lib/types";

export interface HistoryEntry {
  id: string;
  createdAt: string;
  motherFigureIds: [number, number, number, number];
  questionHouse: number;
  questionType: AgamNirgam;
  shortTiming: boolean;
  status: AnswerStatus;
  sthanBali: boolean;
  timingSummary: string | null;
  // Added later: older saved entries do not have these, so all are optional.
  /** Method choice on the page: Standard (AUTO), Direct or + House 1. */
  method?: "AUTO" | "ADD_H1" | "DIRECT";
  /** Houses actually added to form the result figure, e.g. [7, 1] or [7, 12, 1]. */
  formulaHouses?: number[];
  /** Sangraha topic (1-31) picked, when one was. */
  topicNo?: number | null;
  /** Label of the question, scenario or chain that was picked, when one was. */
  questionLabel?: string | null;
  /** "house.no" of the notes question picked. */
  questionKey?: string | null;
  /** Index (0-101) of the section 3.4 scenario picked. */
  scenarioIndex?: number | null;
  inqilabApplied?: boolean;
  /** Notes 9.1 grade for a direct witness-house read (shown instead of Yes/No). */
  witnessGrade?: "ROCK_SOLID" | "SHAKY_AVERAGE" | "AVERAGE" | null;
  gender?: "MALE" | "FEMALE";
}

const KEY = "ramal.predictionHistory.v1";
const MAX_ENTRIES = 10;

/** Loads history, trimming (and persisting the trim) if more than MAX_ENTRIES were saved under an older, higher cap. */
export function loadHistory(): HistoryEntry[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(KEY);
    const entries = raw ? (JSON.parse(raw) as HistoryEntry[]) : [];
    if (entries.length > MAX_ENTRIES) {
      const trimmed = entries.slice(0, MAX_ENTRIES);
      window.localStorage.setItem(KEY, JSON.stringify(trimmed));
      return trimmed;
    }
    return entries;
  } catch {
    return [];
  }
}

export function saveHistoryEntry(entry: HistoryEntry): HistoryEntry[] {
  const existing = loadHistory();
  const next = [entry, ...existing].slice(0, MAX_ENTRIES);
  if (typeof window !== "undefined") {
    window.localStorage.setItem(KEY, JSON.stringify(next));
  }
  return next;
}

export function clearHistory(): void {
  if (typeof window !== "undefined") {
    window.localStorage.removeItem(KEY);
  }
}
