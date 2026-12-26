"use client";

import { useState } from "react";
import { FIGURES } from "@/lib/data/figures";
import { HOUSE_INTERPRETATIONS } from "@/lib/data/houses";
import { describeEntry } from "@/lib/question-description";
import { WITNESS_GRADE_LABEL } from "@/lib/engines/prediction";
import type { HistoryEntry } from "@/lib/history";
import { isBookKey } from "@/lib/book-questions";

const STATUS_LABEL: Record<string, string> = {
  YES: "Yes",
  NO: "No",
  CANT_PREDICT_TODAY: "Can't Predict Today",
  CALCULATION_ERROR: "Calculation Error",
};

/** dd/mm/yyyy, fixed format regardless of browser locale (unlike toLocaleDateString()). */
function formatDate(iso: string): string {
  const d = new Date(iso);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

/** Collapsed-by-default list of the last 10 saved predictions (history itself is capped at 10), shown at the bottom of New Prediction. */
export default function HistorySummary({ entries, onClear }: { entries: HistoryEntry[]; onClear: () => void }) {
  const [open, setOpen] = useState(false);
  if (entries.length === 0) return null;

  function handleClear() {
    if (window.confirm("Clear all saved prediction history? This cannot be undone.")) {
      onClear();
    }
  }

  return (
    <section className="rounded-lg border border-black/10 p-4 dark:border-white/10">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-100 transition hover:bg-indigo-100 dark:bg-indigo-400/10 dark:text-indigo-200 dark:ring-indigo-400/20"
        >
          {open ? "Hide" : "Show"} recent predictions ({entries.length})
        </button>
        <button
          type="button"
          onClick={handleClear}
          className="rounded-lg border border-black/15 px-2 py-1 text-xs uppercase tracking-wide text-black/60 hover:border-red-600/40 hover:text-red-700 dark:border-white/15 dark:text-white/60 dark:hover:text-red-400"
        >
          Clear history
        </button>
      </div>
      {open && (
        <ul className="mt-3 space-y-2">
          {entries.map((entry) => {
            const house = HOUSE_INTERPRETATIONS.find((h) => h.id === entry.questionHouse);
            const figureNames = entry.motherFigureIds
              .map((id) => `${id} ${FIGURES.find((f) => f.id === id)?.sourceName ?? "?"}`)
              .join(", ");
            return (
              <li key={entry.id} className="rounded-lg border border-black/10 p-2 text-sm dark:border-white/10">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-medium">
                    House {entry.questionHouse} -- {house?.primaryTheme ?? "?"}
                  </span>
                  <span className="text-xs text-black/50 dark:text-white/50">{formatDate(entry.createdAt)}</span>
                </div>
                <p className="mt-0.5 text-xs text-black/60 dark:text-white/60">
                  {figureNames} &middot; {entry.questionType} &middot; Short Timing:{" "}
                  {entry.shortTiming ? "Yes" : "No"} &middot; {isBookKey(entry.questionKey) ? "Book question" : entry.witnessGrade ? `Witness grade: ${WITNESS_GRADE_LABEL[entry.witnessGrade]}` : STATUS_LABEL[entry.status] ?? entry.status}
                  {entry.sthanBali && " · Sthan Bali"}
                  {entry.timingSummary && ` · ${entry.timingSummary}`}
                </p>
                {describeEntry(entry).length > 0 && (
                  <p className="mt-0.5 text-xs text-black/50 dark:text-white/50">{describeEntry(entry).join(" · ")}</p>
                )}
              </li>
            );
          })}
        </ul>
      )}
    </section>
  );
}
