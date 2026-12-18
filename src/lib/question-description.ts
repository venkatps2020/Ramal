import { SANGRAHA_QUESTIONS } from "@/lib/data/sangraha-questions";
import type { HistoryEntry } from "@/lib/history";

// Plain-language descriptions of how a question was set up, shared by the history list and the CSV export.

/** "Standard (+ House 1)", "Direct (no +1)", "Scenario formula", ... for the method that was actually in force. */
export function methodLabel(
  method: "AUTO" | "ADD_H1" | "DIRECT" | undefined,
  house: number,
  formulaHouses: number[]
): string {
  if (formulaHouses.length > 2 || (formulaHouses.length === 2 && formulaHouses[0] !== house)) return "Scenario formula (houses added tier by tier)";
  if (formulaHouses.length === 1) {
    if (house === 5) return "Direct (House 5 is never added to House 1)";
    if (house >= 13 && method !== "DIRECT") return "Standard for a witness house (Direct, no +1)";
    return "Direct (no +1)";
  }
  if (method === "ADD_H1" && house >= 13) return "+ House 1 (chosen for a witness house)";
  return "Standard (Target House + House 1)";
}

/** The second line of a history item: formula and method, Sangraha topic, picked question, Inqilab. Empty for old entries. */
export function describeEntry(entry: HistoryEntry): string[] {
  const parts: string[] = [];
  if (entry.formulaHouses && entry.formulaHouses.length > 0) {
    parts.push(`Formula ${entry.formulaHouses.map((h) => `H${h}`).join(" + ")} (${methodLabel(entry.method, entry.questionHouse, entry.formulaHouses)})`);
  }
  if (entry.topicNo) {
    const t = SANGRAHA_QUESTIONS.find((q) => q.no === entry.topicNo);
    if (t) parts.push(`Topic ${t.no}. ${t.shortName}`);
  }
  if (entry.questionLabel) parts.push(entry.questionLabel);
  if (entry.inqilabApplied) parts.push("Inqilab re-cast");
  return parts;
}
