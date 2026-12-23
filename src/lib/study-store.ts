// Study memory kept on this device: missed quiz questions and the reader's own word for each house.

/** A missed question stays until it has been answered right this many times. */
export const RIGHT_NEEDED = 2;

export interface Missed {
  /** Right answers still needed. */
  left: number;
  /** The wording that was asked, so the same question comes back. */
  text: string;
}
export type MissedList = Record<string, Missed>;

export const PAIRS_MISSED_KEY = "ramal.missedPairs.v1";
export const HOUSES_MISSED_KEY = "ramal.missedHouses.v1";
export const MY_WORDS_KEY = "ramal.myWords.v1";

export function updateMissed(old: MissedList, results: { key: string; text: string; right: boolean }[]): MissedList {
  const next = { ...old };
  for (const r of results) {
    if (!r.right) next[r.key] = { left: RIGHT_NEEDED, text: r.text };
    else if (next[r.key]) {
      const left = next[r.key].left - 1;
      if (left > 0) next[r.key] = { ...next[r.key], left };
      else delete next[r.key];
    }
  }
  return next;
}

export function load<T extends object>(key: string): T {
  try {
    const value = JSON.parse(localStorage.getItem(key) ?? "{}");
    return (value && typeof value === "object" ? value : {}) as T;
  } catch {
    return {} as T;
  }
}

export function save(key: string, value: object): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Storage full or blocked: studying still works, it is just not remembered.
  }
}
