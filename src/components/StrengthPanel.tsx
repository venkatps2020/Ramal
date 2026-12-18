"use client";
import { useState } from "react";
import { strengthReport, type Effect } from "@/lib/engines/strength";
import type { FigurePattern, PrashnaChart } from "@/lib/types";

const STYLE: Record<Effect, { dot: string; chip: string; word: string }> = {
  supports: { dot: "bg-emerald-500", chip: "bg-emerald-50 text-emerald-800 ring-emerald-200 dark:bg-emerald-400/10 dark:text-emerald-200 dark:ring-emerald-400/20", word: "Supports" },
  weakens: { dot: "bg-rose-500", chip: "bg-rose-50 text-rose-800 ring-rose-200 dark:bg-rose-400/10 dark:text-rose-200 dark:ring-rose-400/20", word: "Weakens" },
  neutral: { dot: "bg-slate-400", chip: "bg-slate-50 text-slate-700 ring-slate-200 dark:bg-white/5 dark:text-white/70 dark:ring-white/10", word: "Neutral" },
};

/** Strength of the answer (notes chapter 2, 3.0, 11.8): supporting readings shown next to the Yes/No, never changing it. */
export default function StrengthPanel({ chart, house, result }: { chart: PrashnaChart; house: number; result: FigurePattern }) {
  const r = strengthReport(chart, house, result);
  const [open, setOpen] = useState<string | null>(null);
  const total = r.factors.length;
  return (
    <div className="card-accent space-y-3" data-testid="strength-panel">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">Strength of the answer</h3>
          <p className="mt-0.5 text-base font-semibold">
            {r.supports} of {total} readings support it, {r.weakens} weaken it.
          </p>
          <p className="text-xs text-black/55 dark:text-white/55">These readings grade the answer; they do not change the Yes or No.</p>
        </div>
        <div className="flex h-2.5 w-48 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10" aria-hidden>
          <span className="bg-emerald-500" style={{ width: `${(100 * r.supports) / total}%` }} />
          <span className="bg-slate-400" style={{ width: `${(100 * (total - r.supports - r.weakens)) / total}%` }} />
          <span className="bg-rose-500" style={{ width: `${(100 * r.weakens) / total}%` }} />
        </div>
      </div>
      <ul className="space-y-2">
        {r.factors.map((f) => {
          const st = STYLE[f.effect];
          const isOpen = open === f.key;
          return (
            <li key={f.key} className="rounded-xl bg-white p-3 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10">
              <button type="button" aria-expanded={isOpen} onClick={() => setOpen(isOpen ? null : f.key)} className="flex w-full items-start gap-3 text-left">
                <span className={`mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full ${st.dot}`} />
                <span className="min-w-0 flex-1">
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold">{f.title}</span>
                    <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ring-1 ${st.chip}`}>{st.word}</span>
                  </span>
                  <span className="mt-0.5 block text-sm text-black/70 dark:text-white/70">{f.text}</span>
                </span>
                <span className="text-xs text-indigo-600 dark:text-indigo-300">{isOpen ? "Less" : "More"}</span>
              </button>
              {isOpen && (
                <div className="mt-2 space-y-1 pl-5 text-xs text-black/60 dark:text-white/60">
                  {f.lines.map((l, i) => (
                    <p key={i}>{l}</p>
                  ))}
                  <p className="font-semibold text-amber-800 dark:text-amber-200">Source: {f.source}</p>
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
