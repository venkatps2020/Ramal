// Backup and restore of what the app keeps on this device. Restoring merges: nothing already here is deleted, and
// restoring the same file twice changes nothing more.

import type { HistoryEntry } from "@/lib/history";
import type { Progress } from "@/lib/progress";
import { PROGRESS_KEY } from "@/lib/progress";
import { MAX_SAVED, SAVED_KEY, type SavedReading } from "@/lib/saved-readings";
import { DAILY_KEY, REAL_MISSED_KEY, REAL_SEEN_KEY, REVERSE_MISSED_KEY, type Streak } from "@/lib/study";
import { HOUSES_MISSED_KEY, MY_WORDS_KEY, PAIRS_MISSED_KEY, type MissedList } from "@/lib/study-store";

const HISTORY_KEY = "ramal.predictionHistory.v1";
const MAX_HISTORY = 10;
const MISSED_KEYS = [PAIRS_MISSED_KEY, HOUSES_MISSED_KEY, REVERSE_MISSED_KEY, REAL_MISSED_KEY];
export const BACKUP_KEYS = [SAVED_KEY, HISTORY_KEY, MY_WORDS_KEY, PROGRESS_KEY, ...MISSED_KEYS, DAILY_KEY, REAL_SEEN_KEY];

export interface Backup {
  app: "ramal";
  version: 1;
  savedAt: string;
  /** Storage key to its parsed value. */
  data: Record<string, unknown>;
}

type Store = Pick<Storage, "getItem" | "setItem">;

const parse = (raw: string | null): unknown => {
  try {
    return raw === null ? undefined : JSON.parse(raw);
  } catch {
    return undefined;
  }
};

export function makeBackup(store: Store, now: Date = new Date()): Backup {
  const data: Record<string, unknown> = {};
  for (const key of BACKUP_KEYS) {
    const value = parse(store.getItem(key));
    if (value !== undefined) data[key] = value;
  }
  return { app: "ramal", version: 1, savedAt: now.toISOString(), data };
}

/** The backup in a file's text, or null if the file is not a Ramal backup. */
export function readBackup(text: string): Backup | null {
  const b = parse(text) as Partial<Backup> | undefined;
  return b && b.app === "ramal" && b.version === 1 && isObject(b.data) ? (b as Backup) : null;
}

const isObject = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);
const list = (v: unknown): unknown[] => (Array.isArray(v) ? v : []);
const entries = (v: unknown) => (isObject(v) ? Object.entries(v) : []);
const isCast = (v: unknown) => Array.isArray(v) && v.length === 4 && v.every((n) => Number.isInteger(n) && n >= 1 && n <= 16);
const count = (v: unknown): v is number => Number.isInteger(v) && (v as number) >= 0;

const isSaved = (v: unknown): v is SavedReading =>
  isObject(v) && typeof v.id === "string" && typeof v.name === "string" && typeof v.savedAt === "string" && isCast(v.figureIds);
const isHistory = (v: unknown): v is HistoryEntry => isObject(v) && typeof v.id === "string" && typeof v.createdAt === "string" && isCast(v.motherFigureIds);

/** Items of both lists, the ones already here first, one per id, newest first. */
function union<T extends { id: string }>(here: T[], file: T[], date: (t: T) => string): { all: T[]; added: number } {
  const ids = new Set(here.map((x) => x.id));
  const extra = file.filter((x) => !ids.has(x.id) && !!ids.add(x.id));
  return { all: [...here, ...extra].sort((a, b) => date(b).localeCompare(date(a))), added: extra.length };
}

export interface Restored {
  readings: number;
  history: number;
}

export function restoreBackup(store: Store, backup: Backup): Restored {
  const here = (key: string) => parse(store.getItem(key));
  const put = (key: string, value: unknown) => store.setItem(key, JSON.stringify(value));
  const data = backup.data;

  const saved = union(list(here(SAVED_KEY)).filter(isSaved), list(data[SAVED_KEY]).filter(isSaved), (r) => r.savedAt);
  put(SAVED_KEY, saved.all.slice(0, MAX_SAVED));
  const history = union(list(here(HISTORY_KEY)).filter(isHistory), list(data[HISTORY_KEY]).filter(isHistory), (h) => h.createdAt);
  put(HISTORY_KEY, history.all.slice(0, MAX_HISTORY));

  // My words: the file only fills houses that have no word here.
  const words: Record<string, unknown> = Object.fromEntries(entries(data[MY_WORDS_KEY]).filter(([, w]) => typeof w === "string"));
  for (const [h, w] of entries(here(MY_WORDS_KEY))) if (w) words[h] = w;
  put(MY_WORDS_KEY, words);

  // Progress: keep whichever record of a house has more answers, so restoring twice cannot count twice.
  const progress = { ...((here(PROGRESS_KEY) as Progress | undefined) ?? {}) };
  for (const [h, s] of entries(data[PROGRESS_KEY])) {
    if (isObject(s) && count(s.right) && count(s.asked) && s.right <= s.asked && s.asked > (progress[h]?.asked ?? 0))
      progress[h] = { right: s.right, asked: s.asked };
  }
  put(PROGRESS_KEY, progress);

  for (const key of MISSED_KEYS) {
    const missed = { ...((here(key) as MissedList | undefined) ?? {}) };
    for (const [k, m] of entries(data[key])) {
      if (isObject(m) && count(m.left) && typeof m.text === "string" && m.left > (missed[k]?.left ?? 0)) missed[k] = { left: m.left, text: m.text };
    }
    put(key, missed);
  }

  // Practice questions already asked: both lists together, the ones here counted as the more recent.
  const keys = (v: unknown) => (isObject(v) ? list(v.keys).filter((k): k is string => typeof k === "string") : []);
  const mine = keys(here(REAL_SEEN_KEY));
  put(REAL_SEEN_KEY, { keys: [...new Set(keys(data[REAL_SEEN_KEY]).filter((k) => !mine.includes(k))), ...mine] });

  const streak = data[DAILY_KEY];
  if (isObject(streak) && typeof streak.last === "string" && count(streak.streak) && streak.last > ((here(DAILY_KEY) as Streak | undefined)?.last ?? ""))
    put(DAILY_KEY, { last: streak.last, streak: streak.streak });

  return { readings: saved.added, history: history.added };
}
