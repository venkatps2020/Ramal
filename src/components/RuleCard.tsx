"use client";

import { useMemo, useState } from "react";
import NextCastEntry from "@/components/NextCastEntry";
import { CLASSICAL_RULE_TEXT } from "@/lib/data/house-pages";
import type { ClassicalRule } from "@/lib/data/house-rules";
import { CLASS_LABEL } from "@/lib/data/class-notes";
import { isClassRule } from "@/lib/book-questions";
import { answerTables, classNotes, readRule, type Tone } from "@/lib/engines/house-rules";
import { buildPrashnaKundali } from "@/lib/engines/kundali";
import type { PrashnaChart } from "@/lib/types";

type FourIds = [number, number, number, number];

const TONE: Record<Tone, string> = {
  good: "border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-400/10 dark:text-emerald-200",
  mid: "border-amber-500 bg-amber-50 text-amber-900 dark:bg-amber-400/10 dark:text-amber-200",
  bad: "border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-400/10 dark:text-rose-200",
  info: "border-indigo-400 bg-indigo-50 text-indigo-900 dark:bg-indigo-400/10 dark:text-indigo-100",
};

/** One book question worked out on a chart. */
export default function RuleCard({ rule, chart, open, initialGender = null }: { rule: ClassicalRule; chart: PrashnaChart; open: boolean; initialGender?: "FEMALE" | "MALE" | null }) {
  const [second, setSecond] = useState<FourIds | null>(null);
  const [gender, setGender] = useState<"FEMALE" | "MALE" | null>(initialGender);
  const [showText, setShowText] = useState(false);
  const secondChart = useMemo(() => (second ? buildPrashnaKundali(second).chart : null), [second]);
  const r = readRule(rule, chart, { second: secondChart, gender: gender ?? undefined });
  const notes = classNotes(rule, chart, r);
  const fromClass = isClassRule(rule);
  const needsSecond = rule.parts?.some((p) => p.cast === 2);
  return (
    <details open={open} className="card" data-testid={`rule-${rule.key}`}>
      <summary className="flex cursor-pointer items-start gap-3">
        <span className="inline-flex h-9 min-w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 px-2 text-sm font-bold text-white shadow-md">{fromClass ? "C" : "Q"}{rule.no}</span>
        <h3 className="pt-1 font-semibold leading-snug">{rule.question}</h3>
      </summary>
      <div className="mt-3 space-y-3">
      {rule.custom === "SECOND_MARRIAGE" && (
        <div className="flex flex-wrap gap-2 text-xs">
          {([null, "FEMALE", "MALE"] as const).map((g) => (
            <button
              key={String(g)}
              type="button"
              aria-pressed={gender === g}
              onClick={() => setGender(g)}
              className={`rounded-lg border px-3 py-1 ${gender === g ? "border-indigo-600 bg-indigo-600 text-white" : "border-black/15 bg-white dark:border-white/15 dark:bg-white/5"}`}
            >
              {g === null ? "Both" : g === "FEMALE" ? "Woman asking" : "Man asking"}
            </button>
          ))}
        </div>
      )}
      {r.lines.length > 0 && (
        <ul className="space-y-1.5">
          {r.lines.map((l, i) => (
            <li key={i} className={`rounded-lg border-l-4 px-3 py-2 text-sm font-medium ${TONE[l.tone]}`}>
              {l.text}
            </li>
          ))}
        </ul>
      )}
      {r.working.length > 0 && (
        <ul className="space-y-0.5 text-xs text-black/55 dark:text-white/55">
          {r.working.map((w, i) => (
            <li key={i}>{w}</li>
          ))}
        </ul>
      )}
      {answerTables(rule, chart, secondChart).map((t) => (
        <div key={t.title} className="rounded-xl border border-black/10 p-3 dark:border-white/10" data-testid="answer-table">
          <p className="text-xs font-semibold uppercase tracking-wide text-black/55 dark:text-white/55">All answers for this question, by the figure from {t.title}</p>
          <ul className="mt-2 space-y-1">
            {t.rows.map((row) => (
              <li key={row.figures} aria-current={row.formed ? "true" : undefined} className={`rounded-lg px-2 py-1.5 text-sm ${row.formed ? "bg-indigo-100 font-semibold dark:bg-indigo-400/20" : "text-black/70 dark:text-white/70"}`}>
                <span className="block text-xs text-black/55 dark:text-white/55">{row.figures}{row.formed ? " (your cast)" : ""}</span>
                {row.text}
              </li>
            ))}
          </ul>
        </div>
      ))}
      {notes.length > 0 && (
        <div className="rounded-xl border border-dashed border-violet-300 p-3 dark:border-violet-400/40" data-testid="class-notes">
          <p className="text-xs font-semibold uppercase tracking-wide text-violet-800 dark:text-violet-200">{CLASS_LABEL}</p>
          {notes.map((n) => (
            <p key={n} className="mt-1 text-sm text-black/75 dark:text-white/75">{n}</p>
          ))}
        </div>
      )}
      {needsSecond && (
        <div className="rounded-xl bg-violet-50/70 p-3 dark:bg-white/5">
          <p className="text-xs font-semibold text-violet-800 dark:text-violet-200">
            {second ? "Second chart recorded." : "The book asks for a new chart for the second part. Cast again and record it here."}
          </p>
          <div className="mt-2">
            <NextCastEntry initial={second ?? [1, 2, 3, 5]} buttonLabel={second ? "Replace the second chart" : "Record the second chart"} onAdd={setSecond} />
          </div>
        </div>
      )}
      {fromClass ? (
        <p className="text-xs font-medium text-amber-900 dark:text-amber-200">{CLASS_LABEL}. {rule.check}</p>
      ) : (
        <footer className="flex flex-wrap items-center gap-2 text-xs">
          <button type="button" onClick={() => setShowText((v) => !v)} className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 font-semibold text-indigo-700 ring-1 ring-indigo-100 hover:bg-indigo-100 dark:bg-indigo-400/10 dark:text-indigo-200 dark:ring-indigo-400/20">
            {showText ? "Hide the original notes" : "Show the original notes"}
          </button>
          <span className="rounded-full bg-amber-50 px-3 py-1 font-medium text-amber-900 ring-1 ring-amber-200 dark:bg-amber-400/10 dark:text-amber-200 dark:ring-amber-400/20">
            Checked against the Final book (p. {rule.book.join(", ")}): {rule.check}
          </span>
        </footer>
      )}
      {showText && (
        <blockquote className="space-y-1 border-l-4 border-indigo-200 pl-3 text-sm text-black/70 dark:border-indigo-400/40 dark:text-white/70">
          {CLASSICAL_RULE_TEXT[rule.key].map((t, i) => (
            <p key={i}>{t}</p>
          ))}
        </blockquote>
      )}
      </div>
    </details>
  );
}
