"use client";
import { useState } from "react";
import { FIGURES } from "@/lib/data/figures";
import { patternToFigureId, type FourIds } from "@/lib/engines/casting";
import type { FigurePattern, Symbol } from "@/lib/types";

const ROWS = ["Fire", "Air", "Water", "Earth"] as const;

/**
 * Dice-mark entry (notes 2.3 method 2): ONE throw of the dice gives all four Mother Figures. Each Shakal is a column of
 * four dice read top to bottom as Fire, Air, Water, Earth; a die showing ONE dot is a Bindu (0), TWO dots a Rekha (-).
 * The notes read H1 to H4 from right to left, so Shakal 1 (House 1) sits at the right of the grid. The Shakal number and
 * name appear under each column as soon as its four dice are set.
 */
export function applyDie(ids: FourIds, throwIndex: number, dieIndex: number, symbol: Symbol): FourIds {
  const pattern = [...FIGURES.find((f) => f.id === ids[throwIndex])!.pattern] as FigurePattern;
  pattern[dieIndex] = symbol;
  const next = [...ids] as FourIds;
  next[throwIndex] = patternToFigureId(pattern);
  return next;
}

export default function DiceEntry({
  ids,
  onChange,
  entered,
  onEntered,
}: {
  ids: FourIds;
  onChange: (ids: FourIds) => void;
  /** Shakals already cast. A Shakal not yet cast starts with no die marked. Omitted = all cast. */
  entered?: boolean[];
  onEntered?: (t: number) => void;
}) {
  const [marks, setMarks] = useState<Array<Array<Symbol | null>>>(() => Array.from({ length: 4 }, () => [null, null, null, null]));
  const isCast = (t: number) => entered?.[t] ?? true;
  function setDie(t: number, d: number, symbol: Symbol) {
    if (isCast(t)) return onChange(applyDie(ids, t, d, symbol));
    const column = marks[t].map((m, i) => (i === d ? symbol : m));
    setMarks((prev) => prev.map((c, i) => (i === t ? column : c)));
    if (column.every((m) => m !== null)) {
      const next = [...ids] as FourIds;
      next[t] = patternToFigureId(column as FigurePattern);
      onChange(next);
      onEntered?.(t);
    }
  }
  // Right to left: House 1 at the right edge of the grid.
  const order = [3, 2, 1, 0];
  return (
    <div className="space-y-3">
      <p className="text-xs text-black/50 dark:text-white/50">
        One throw gives all four Shakals. Each column below is one Shakal made of four dice, top to bottom. One dot = Bindu
        (0). Two dots = Rekha (-). Shakal 1 (House 1) is at the right.
      </p>
      <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:grid-cols-4">
        {order.map((t) => {
          const id = ids[t];
          const f = FIGURES.find((x) => x.id === id)!;
          return (
            <div key={t} className="rounded-lg border border-black/10 p-3 dark:border-white/10">
              <div className="text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">
                Shakal {t + 1} (House {t + 1})
              </div>
              <div className="mt-2 space-y-1.5">
                {ROWS.map((row, d) => (
                  <div key={row} className="flex items-center gap-1.5">
                    <span className="w-10 text-xs text-black/50 dark:text-white/50">{row}</span>
                    {(["0", "-"] as Symbol[]).map((s) => (
                      <button
                        key={s}
                        type="button"
                        aria-pressed={(isCast(t) ? f.pattern[d] : marks[t][d]) === s}
                        onClick={() => setDie(t, d, s)}
                        className={`rounded-lg border px-2 py-1 text-xs ${
                          (isCast(t) ? f.pattern[d] : marks[t][d]) === s
                            ? "border-indigo-600 bg-indigo-600 text-white shadow-sm dark:border-indigo-400 dark:bg-indigo-500 dark:text-white"
                            : "border-black/15 bg-white hover:border-indigo-300 hover:bg-indigo-50 dark:border-white/15 dark:bg-white/5 dark:hover:bg-white/10"
                        }`}
                      >
                        {s === "0" ? "1 dot" : "2 dots"}
                      </button>
                    ))}
                  </div>
                ))}
              </div>
              <div className="mt-2 rounded-lg bg-[#4f46e5]/5 px-2 py-1 text-sm font-medium dark:bg-[#a5b4fc]/10">
                {isCast(t) ? `Shakal #${f.id} ${f.sourceName}` : "Set all four dice"}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
