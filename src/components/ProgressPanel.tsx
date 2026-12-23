"use client";

import { useState } from "react";
import { HOUSE_RECALL } from "@/lib/data/cheat-sheet-recall";
import { PROGRESS_KEY, weakHouses, type Progress } from "@/lib/progress";
import { DAILY_KEY, REAL_MISSED_KEY, REVERSE_MISSED_KEY } from "@/lib/study";
import { load, save, HOUSES_MISSED_KEY, PAIRS_MISSED_KEY } from "@/lib/study-store";

/** Everything practice remembers. "My word" is the reader's own writing, so it is not in the list. */
const PRACTICE_KEYS = [PROGRESS_KEY, PAIRS_MISSED_KEY, HOUSES_MISSED_KEY, REVERSE_MISSED_KEY, REAL_MISSED_KEY, DAILY_KEY];

const chip = "rounded-full px-3 py-1 text-sm ring-1 ring-black/10 dark:ring-white/15";

export default function ProgressPanel() {
  const [progress, setProgress] = useState(() => load<Progress>(PROGRESS_KEY));
  const weak = weakHouses(progress);
  const [cleared, setCleared] = useState(false);
  const clear = () => {
    if (!window.confirm("Clear all practice: scores, missed questions and the Daily five streak? Your own words are kept.")) return;
    for (const key of PRACTICE_KEYS) save(key, {});
    setProgress({});
    setCleared(true);
  };
  return (
    <div className="space-y-3" data-testid="study-progress">
      <p className="text-sm font-semibold" role="status">
        {Object.keys(progress).length === 0
          ? "No answers yet. Try any practice button and your scores appear here."
          : weak.length
            ? `Work on these first: ${weak.map((h) => `House ${h}`).join(", ")}.`
            : "No weak houses so far."}
      </p>
      <ul className="grid gap-2 sm:grid-cols-2">
        {HOUSE_RECALL.slice(0, 12).map((r) => {
          const s = progress[r.house];
          const percent = s ? Math.round((100 * s.right) / s.asked) : 0;
          return (
            <li key={r.house} className="rounded-xl p-2 ring-1 ring-black/10 dark:ring-white/15">
              <p className="flex justify-between gap-3 text-sm">
                <span>
                  <span className="font-semibold">House {r.house}</span> {r.hook}
                </span>
                <span className="shrink-0 text-black/60 dark:text-white/60">{s ? `${s.right} of ${s.asked} (${percent}%)` : "not yet"}</span>
              </p>
              <div className="mt-1 h-2 rounded-full bg-black/10 dark:bg-white/15" aria-hidden>
                <div className={`h-2 rounded-full ${weak.includes(r.house) ? "bg-amber-500" : "bg-emerald-500"}`} style={{ width: `${percent}%` }} />
              </div>
            </li>
          );
        })}
      </ul>
      {/* Always offered: missed questions and the streak can exist before any score does. */}
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className={chip} onClick={clear}>
          Clear all practice
        </button>
        {cleared && <span className="text-xs text-black/55 dark:text-white/55">Cleared. Your own words are kept.</span>}
      </div>
    </div>
  );
}
