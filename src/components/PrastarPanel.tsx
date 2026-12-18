"use client";
import { useState } from "react";
import FigureGlyph from "@/components/FigureGlyph";
import Explain from "@/components/Explain";
import { explainPrastar } from "@/lib/explain";
import { prastarForChart } from "@/lib/engines/prastar";
import { SANGRAHA_QUESTIONS } from "@/lib/data/sangraha-questions";
import { TOPIC_NOTES } from "@/lib/data/sangraha-topic-map";
import Link from "next/link";
import { patternToFigureId } from "@/lib/engines/casting";
import type { FigurePattern, PrashnaChart } from "@/lib/types";

const toPattern = (s: string) => s.split("") as FigurePattern;

/** The classic 31-question answers for the Prastar this chart falls on (Ramal Jyotish Sangraha). */
export default function PrastarPanel({ chart, highlightTopic }: { chart: PrashnaChart; highlightTopic: number | null }) {
  const prastar = prastarForChart(chart);
  const [open, setOpen] = useState(false);
  if (!prastar) {
    return <p className="text-sm text-black/60 dark:text-white/60">No Prastar matches this chart.</p>;
  }
  const highlighted = highlightTopic ? SANGRAHA_QUESTIONS.find((q) => q.no === highlightTopic) : null;
  return (
    <div>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-100 transition hover:bg-indigo-100 dark:bg-indigo-400/10 dark:text-indigo-200 dark:ring-indigo-400/20 print:hidden"
      >
        {open ? "Hide Prastar answers" : `Show Prastar answers (Prastar ${prastar.number} of 128)`}
      </button>
      <p className="mt-1 text-xs text-black/45 dark:text-white/45 print:hidden">
        The classic answers to 31 questions for the chart these figures fall on (Places 14, 15 and 13).
      </p>
      <Explain lines={explainPrastar(chart, prastar.number)} label="How was the Prastar found?" />
      <Link
        href={`/prastar?cast=${[1, 2, 3, 4].map((h) => patternToFigureId(chart[h])).join(",")}${highlightTopic ? `&q=${highlightTopic}` : ""}`}
        className="mt-1 inline-flex items-center gap-1 rounded-full bg-violet-50 px-3 py-1 text-xs font-semibold text-violet-700 ring-1 ring-violet-100 transition hover:bg-violet-100 dark:bg-violet-400/10 dark:text-violet-200 dark:ring-violet-400/20 print:hidden"
      >
        Walk through all 31 answers for this chart
      </Link>
      {highlighted && !open && (
        <p className="mt-2 text-sm">
          <span className="font-medium">{highlighted.topic}:</span>{" "}
          {prastar.answers[highlighted.no - 1]}
          {TOPIC_NOTES[highlighted.no] && <span className="block text-xs text-black/50 dark:text-white/50">{TOPIC_NOTES[highlighted.no]}</span>}
        </p>
      )}
      {open && (
        <div className="mt-3 space-y-3">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            {([["Figure 14", prastar.fig14], ["Figure 15", prastar.fig15], ["Figure 13", prastar.fig13]] as const).map(
              ([label, p]) => (
                <span key={label} className="flex items-center gap-1.5 rounded-lg border border-black/10 px-2 py-1 dark:border-white/10">
                  <FigureGlyph pattern={toPattern(p)} className="text-[#4f46e5] dark:text-[#a5b4fc]" />
                  {label}
                </span>
              )
            )}
          </div>
          <ol className="space-y-2">
            {SANGRAHA_QUESTIONS.map((q) => (
              <li
                key={q.no}
                className={`rounded-lg border p-2 text-sm ${
                  q.no === highlightTopic
                    ? "border-[#4f46e5]/50 bg-[#4f46e5]/5 dark:border-[#a5b4fc]/50 dark:bg-[#a5b4fc]/10"
                    : "border-black/10 dark:border-white/10"
                }`}
              >
                <div className="text-xs font-medium text-black/60 dark:text-white/60">
                  {q.no}. {q.topic} -- {q.fullQuestion}
                </div>
                <div className="mt-0.5">{prastar.answers[q.no - 1]}</div>
                {TOPIC_NOTES[q.no] && <div className="mt-0.5 text-xs text-black/50 dark:text-white/50">{TOPIC_NOTES[q.no]}</div>}
              </li>
            ))}
          </ol>
        </div>
      )}
    </div>
  );
}
