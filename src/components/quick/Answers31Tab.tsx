"use client";
import Link from "next/link";
import { useMemo, useState } from "react";
import Explain from "@/components/Explain";
import FigureGlyph from "@/components/FigureGlyph";
import NextCastEntry from "@/components/NextCastEntry";
import { FIGURES } from "@/lib/data/figures";
import { SANGRAHA_QUESTIONS } from "@/lib/data/sangraha-questions";
import { TOPIC_NOTES } from "@/lib/data/sangraha-topic-map";
import type { FourIds } from "@/lib/engines/casting";
import { buildPrashnaKundali } from "@/lib/engines/kundali";
import { prastarForChart } from "@/lib/engines/prastar";
import { explainPrastar } from "@/lib/explain";
import type { FigurePattern } from "@/lib/types";

const nameOf = (p: string) => FIGURES.find((f) => f.pattern.join("") === p)?.sourceName ?? "?";

/** The 31 classic questions (Ramal Jyotish Sangraha) answered for the Prastar the cast falls on. */
export default function Answers31Tab() {
  const [ids, setIds] = useState<FourIds | null>(null);
  const [no, setNo] = useState(1);
  const [all, setAll] = useState(false);
  const chart = useMemo(() => (ids ? buildPrashnaKundali(ids).chart : null), [ids]);
  const prastar = chart ? prastarForChart(chart) : null;
  const q = SANGRAHA_QUESTIONS[no - 1];
  return (
    <section className="card space-y-4">
      <p className="text-sm text-black/65 dark:text-white/65">
        Every cast falls on one of the 128 Prastars of Ramal Jyotish Sangraha. Each Prastar answers the same 31 classic questions. Cast four figures while
        thinking of your question, then pick the question.
      </p>
      <NextCastEntry initial={[1, 2, 3, 4]} buttonLabel="Find the answers" onAdd={(n) => { setIds(n); setAll(false); }} />
      {ids && chart && !prastar && <p className="text-sm">No Prastar matches this cast.</p>}
      {ids && chart && prastar && (
        <>
          <div className="flex flex-wrap items-center gap-3 rounded-xl bg-gradient-to-br from-indigo-700 via-violet-700 to-fuchsia-700 p-4 text-white" data-testid="prastar-summary">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">Prastar</p>
              <p className="font-display text-4xl font-semibold leading-none">{prastar.number}</p>
              <p className="mt-1 text-xs text-white/75">of 128</p>
            </div>
            {([["Place 14", prastar.fig14], ["Place 15", prastar.fig15], ["Place 13", prastar.fig13]] as const).map(([l, p]) => (
              <span key={l} className="flex items-center gap-2 rounded-xl bg-white/15 px-3 py-1.5 text-sm ring-1 ring-white/25">
                <span className="rounded-lg bg-white p-1 text-indigo-700">
                  <FigureGlyph pattern={p.split("") as FigurePattern} />
                </span>
                <span>
                  <span className="block text-[11px] uppercase tracking-wide text-white/70">{l}</span>
                  {nameOf(p)}
                </span>
              </span>
            ))}
          </div>
          <Explain lines={explainPrastar(chart, prastar.number)} label="How was the Prastar found?" />
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {SANGRAHA_QUESTIONS.map((x) => (
                <button key={x.no} type="button" aria-label={`Question ${x.no}`} aria-pressed={!all && no === x.no} onClick={() => { setNo(x.no); setAll(false); }} className={`h-8 w-8 rounded-lg text-xs font-bold ring-1 ${!all && no === x.no ? "bg-indigo-600 text-white ring-indigo-600" : "bg-white ring-black/10 hover:ring-indigo-300 dark:bg-white/5 dark:ring-white/10"}`}>
                  {x.no}
                </button>
              ))}
            </div>
            <button type="button" className="btn-secondary" aria-pressed={all} onClick={() => setAll((v) => !v)}>
              {all ? "Show one question" : "Show all 31"}
            </button>
          </div>
          <div className="space-y-3">
            {(all ? SANGRAHA_QUESTIONS : [q]).map((x) => (
              <article key={x.no} className="rounded-2xl bg-white p-4 ring-1 ring-black/10 dark:bg-white/[0.03] dark:ring-white/10" data-testid={`quick-answer-${x.no}`}>
                <div className="flex items-start gap-3">
                  <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-bold text-white">{x.no}</span>
                  <div className="min-w-0 flex-1">
                    <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">{x.topic}</p>
                    <p className="text-sm text-black/60 dark:text-white/60">{x.fullQuestion}</p>
                    <p className="mt-2 text-base font-semibold">{prastar.answers[x.no - 1]}</p>
                    <Explain lines={[`Your four figures give Prastar ${prastar.number} of 128 (see "How was the Prastar found?" above).`, `The answer is the entry for Prastar ${prastar.number} under question ${x.no} in the Ramal Jyotish Sangraha table.`]} />
                    {TOPIC_NOTES[x.no] && <p className="mt-1 text-xs text-black/50 dark:text-white/50">{TOPIC_NOTES[x.no]}</p>}
                  </div>
                </div>
              </article>
            ))}
          </div>
          <Link href={`/prastar?cast=${ids.join(",")}&q=${no}`} className="btn-secondary inline-flex">
            Open the full walk-through
          </Link>
        </>
      )}
    </section>
  );
}
