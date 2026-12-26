// Named readings the user chose to keep (localStorage only, like the history). Unlike history these are never trimmed to 10.
"use client";
import type { AgamNirgam } from "@/lib/types";

export interface SavedReading {
  id: string;
  name: string;
  note: string;
  savedAt: string;
  figureIds: [number, number, number, number];
  questionHouse: number;
  questionType: AgamNirgam;
  method: "AUTO" | "ADD_H1" | "DIRECT";
  formulaHouses: number[] | null;
  topicNo: number | null;
  questionKey: string | null;
  scenarioIndex: number | null;
  questionLabel: string | null;
  shortTiming: boolean;
  gender: "FEMALE" | "MALE" | null;
  /** Answer when saved, for the list ("Yes", "No", ...). */
  answer: string;
}

export const SAVED_KEY = "ramal.savedReadings.v1";
export const MAX_SAVED = 200;

function read(): SavedReading[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(SAVED_KEY);
    const v = raw ? JSON.parse(raw) : [];
    return Array.isArray(v) ? (v as SavedReading[]) : [];
  } catch {
    return [];
  }
}
function write(list: SavedReading[]): SavedReading[] {
  if (typeof window !== "undefined") window.localStorage.setItem(SAVED_KEY, JSON.stringify(list));
  return list;
}

export const loadSaved = (): SavedReading[] => read();
export function saveReading(r: Omit<SavedReading, "id" | "savedAt">): SavedReading[] {
  const entry: SavedReading = { ...r, name: r.name.trim() || "Untitled reading", id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`, savedAt: new Date().toISOString() };
  return write([entry, ...read()].slice(0, MAX_SAVED));
}
export const deleteSaved = (id: string): SavedReading[] => write(read().filter((x) => x.id !== id));
export const renameSaved = (id: string, name: string): SavedReading[] => write(read().map((x) => (x.id === id ? { ...x, name: name.trim() || x.name } : x)));
