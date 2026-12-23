// How well each house is remembered, gathered from every practice mode. Kept on this device.

import { load, save } from "@/lib/study-store";

export const PROGRESS_KEY = "ramal.progress.v1";

export interface HouseScore {
  right: number;
  asked: number;
}
export type Progress = Record<string, HouseScore>;

/** A house counts as weak once it has been asked a few times and is right less often than this. */
const WEAK_BELOW = 0.7;
const ENOUGH = 3;

export function addResults(old: Progress, results: { house: number; right: boolean }[]): Progress {
  const next = { ...old };
  for (const { house, right } of results) {
    const s = next[house] ?? { right: 0, asked: 0 };
    next[house] = { right: s.right + (right ? 1 : 0), asked: s.asked + 1 };
  }
  return next;
}

export function weakHouses(progress: Progress): number[] {
  const rate = (h: string) => progress[h].right / progress[h].asked;
  return Object.keys(progress)
    .filter((h) => progress[h].asked >= ENOUGH && rate(h) < WEAK_BELOW)
    .sort((a, b) => rate(a) - rate(b))
    .map(Number);
}

export function recordResults(results: { house: number; right: boolean }[]): void {
  save(PROGRESS_KEY, addResults(load<Progress>(PROGRESS_KEY), results));
}
