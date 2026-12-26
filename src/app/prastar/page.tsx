"use client";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import Explain from "@/components/Explain";
import FigureGlyph from "@/components/FigureGlyph";
import NextCastEntry from "@/components/NextCastEntry";
import { FIGURES } from "@/lib/data/figures";
import { SANGRAHA_QUESTIONS } from "@/lib/data/sangraha-questions";
import { SANGRAHA_TOPIC_SETUP, TOPIC_NOTES } from "@/lib/data/sangraha-topic-map";
import type { FourIds } from "@/lib/engines/casting";
import { buildPrashnaKundali } from "@/lib/engines/kundali";
import { unreadableReason } from "@/lib/engines/multi-cast";
import { prastarForChart } from "@/lib/engines/prastar";
import { explainPrastar } from "@/lib/explain";
import { LAST_CAST_KEY } from "@/lib/house-page-helpers";
import type { FigurePattern } from "@/lib/types";

/** Groups for finding a question quickly; navigation only, the 31 questions keep their own numbers. */
const GROUPS: Array<{ label: string; topics: number[] }> = [
  { label: "You", topics: [1, 2, 8] },
  { label: "Money & work", topics: [3, 21, 24, 31] },
  { label: "Family", topics: [4, 6, 9, 13, 25] },
  { label: "Love & marriage", topics: [10, 16] },
  { label: "Home, travel & animals", topics: [5, 7, 23, 30] },
  { label: "Health", topics: [12] },
  { label: "People", topics: [14, 17, 27, 28] },
  { label: "Lost, legal & disputes", topics: [15, 18, 19, 20, 29] },
  { label: "News, dreams & the year", topics: [11, 22, 26] },
];
const parseCast = (s: string | null): FourIds | null => {
  if (!s) return null;
  const n = s.split(",").map(Number);
  return n.length === 4 && n.every((x) => Number.isInteger(x) && x >= 1 && x <= 16) ? (n as FourIds) : null;
};
const toPattern = (s: string) => s.split("") as FigurePattern;
const nameOf = (p: string) => FIGURES.find((f) => f.pattern.join("") === p)?.sourceName ?? "?";

export default function PrastarWalkthrough() {
  const [ids, setIds] = useState<FourIds | null>(null);
  const [editCast, setEditCast] = useState(false);
  const [mode, setMode] = useState<"steps" | "list">("steps");
  const [current, setCurrent] = useState(1);
  const [group, setGroup] = useState<string | null>(null);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const c = parseCast(q.get("cast")) ?? parseCast(window.localStorage.getItem(LAST_CAST_KEY));
    if (c) setIds(c);
    const t = Number(q.get("q"));
    if (t >= 1 && t <= 31) setCurrent(t);
  }, []);
  // No sample chart: no answers until the person has cast.
  const chart = useMemo(() => (ids ? buildPrashnaKundali(ids).chart : null), [ids]);
  const prastar = chart ? prastarForChart(chart) : null;
  const banned = ids ? unreadableReason(ids) : null;
  const topics = group ? GROUPS.find((g) => g.label === group)!.topics : SANGRAHA_QUESTIONS.map((q) => q.no);
  const cast = ids?.join(",") ?? "";

  const Card = ({ no }: { no: number }) => {
    const q = SANGRAHA_QUESTIONS[no - 1];
    const setup = SANGRAHA_TOPIC_SETUP.find((t) => t.topicNo === no)!;
    return (
      <article className="rounded-2xl bg-white p-4 ring-1 ring-black/10 dark:bg-white/[0.03] dark:ring-white/10" data-testid={`answer-${no}`}>
        <div className="flex items-start gap-3">
          <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-sm font-bold text-white">{no}</span>
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">{q.topic}</p>
            <p className="text-sm text-black/60 dark:text-white/60">{q.fullQuestion}</p>
            <p className="mt-2 text-base font-semibold">{prastar!.answers[no - 1]}</p>
            {TOPIC_NOTES[no] && <p className="mt-1 text-xs text-black/50 dark:text-white/50">{TOPIC_NOTES[no]}</p>}
          </div>
        </div>
        {setup.house !== null && (
          <div className="mt-3 flex justify-end print:hidden">
            <Link href={`/new-prediction?t=${no}&cast=${cast}`} className="btn-secondary">
              Ask as a Yes / No (House {setup.house})
            </Link>
          </div>
        )}
      </article>
    );
  };

  const pos = topics.indexOf(current);
  const step = (d: number) => {
    const i = pos < 0 ? 0 : Math.min(topics.length - 1, Math.max(0, pos + d));
    setCurrent(topics[i]);
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold tracking-tight">Classic answers for this chart</h1>
        <p className="mt-1 max-w-prose text-sm text-black/60 dark:text-white/60">
          Every chart matches one of 128 fixed patterns (called a Prastar), and each pattern has a ready answer to the same 31 classic questions, such as marriage, wealth and health. Step through the questions one at a time, or see them all.
        </p>
      </div>

      <section className="card space-y-3 print:hidden">
        {!ids && <p className="text-sm font-semibold">Cast your four figures to see the answers.</p>}
        {ids && (
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {[3, 2, 1, 0].map((i) => {
                const f = FIGURES.find((x) => x.id === ids[i])!;
                return (
                  <span key={i} className="flex items-center gap-2 rounded-xl bg-indigo-50 px-3 py-1.5 text-sm ring-1 ring-indigo-100 dark:bg-white/5 dark:ring-white/10">
                    <FigureGlyph pattern={f.pattern} className="text-indigo-600 dark:text-indigo-300" />
                    Card {i + 1}: #{f.id} {f.sourceName}
                  </span>
                );
              })}
            </div>
            <button type="button" className="btn-secondary" onClick={() => setEditCast((v) => !v)}>
              {editCast ? "Close" : "Change the cast"}
            </button>
          </div>
        )}
        {banned && <p className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:bg-amber-400/10 dark:text-amber-200">{banned} The answers below are shown for reference.</p>}
        {(!ids || editCast) && (
          <NextCastEntry
            buttonLabel="Use this cast"
            onAdd={(n) => {
              setIds(n);
              setEditCast(false);
              window.history.replaceState(null, "", `?cast=${n.join(",")}`);
            }}
          />
        )}
      </section>

      {!ids ? null : !prastar ? (
        <p className="card text-sm">No Prastar matches this chart.</p>
      ) : (
        <>
          <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700 via-violet-700 to-fuchsia-700 p-6 text-white shadow-xl shadow-indigo-900/20" data-testid="prastar-hero">
            <div className="flex flex-wrap items-center gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">Prastar</p>
                <p className="font-display text-5xl font-semibold leading-none">{prastar.number}</p>
                <p className="mt-1 text-xs text-white/75">of 128{prastar.bookPages ? ` -- book pp. ${prastar.bookPages.join("-")}` : ""}</p>
              </div>
              <div className="flex flex-wrap gap-3">
                {([["Place 14", prastar.fig14], ["Place 15", prastar.fig15], ["Place 13", prastar.fig13]] as const).map(([l, p]) => (
                  <span key={l} className="flex items-center gap-2 rounded-2xl bg-white/15 px-3 py-2 text-sm ring-1 ring-white/25">
                    <span className="rounded-lg bg-white p-1.5 text-indigo-700">
                      <FigureGlyph pattern={toPattern(p)} />
                    </span>
                    <span>
                      <span className="block text-xs uppercase tracking-wide text-white/70">{l}</span>
                      {nameOf(p)}
                    </span>
                  </span>
                ))}
              </div>
            </div>
          </section>
          <div className="print:hidden">
            <Explain lines={explainPrastar(chart!, prastar.number)} label="How was the Prastar found?" />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 print:hidden">
            <div className="flex flex-wrap gap-1.5">
              <button type="button" aria-pressed={group === null} onClick={() => setGroup(null)} className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${group === null ? "bg-indigo-600 text-white ring-indigo-600" : "bg-white ring-black/10 dark:bg-white/5 dark:ring-white/10"}`}>
                All 31
              </button>
              {GROUPS.map((g) => (
                <button
                  key={g.label}
                  type="button"
                  aria-pressed={group === g.label}
                  onClick={() => {
                    setGroup(g.label);
                    setCurrent(g.topics[0]);
                  }}
                  className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${group === g.label ? "bg-indigo-600 text-white ring-indigo-600" : "bg-white ring-black/10 hover:ring-indigo-300 dark:bg-white/5 dark:ring-white/10"}`}
                >
                  {g.label} ({g.topics.length})
                </button>
              ))}
            </div>
            <div className="flex gap-1.5">
              <button type="button" aria-pressed={mode === "steps"} onClick={() => setMode("steps")} className={`rounded-lg px-3 py-1.5 text-xs font-semibold ring-1 ${mode === "steps" ? "bg-indigo-600 text-white ring-indigo-600" : "bg-white ring-black/10 dark:bg-white/5 dark:ring-white/10"}`}>
                One at a time
              </button>
              <button type="button" aria-pressed={mode === "list"} onClick={() => setMode("list")} className={`rounded-lg px-3 py-1.5 text-xs font-semibold ring-1 ${mode === "list" ? "bg-indigo-600 text-white ring-indigo-600" : "bg-white ring-black/10 dark:bg-white/5 dark:ring-white/10"}`}>
                All on one page
              </button>
              <button type="button" onClick={() => window.print()} className="btn-secondary">
                Print
              </button>
            </div>
          </div>

          {mode === "steps" ? (
            <div className="space-y-3 print:hidden">
              <div className="flex flex-wrap gap-1.5">
                {topics.map((n) => (
                  <button key={n} type="button" aria-label={`Question ${n}`} aria-pressed={current === n} onClick={() => setCurrent(n)} className={`h-8 w-8 rounded-lg text-xs font-bold ring-1 ${current === n ? "bg-indigo-600 text-white ring-indigo-600" : "bg-white ring-black/10 hover:ring-indigo-300 dark:bg-white/5 dark:ring-white/10"}`}>
                    {n}
                  </button>
                ))}
              </div>
              <Card no={topics.includes(current) ? current : topics[0]} />
              <div className="flex items-center justify-between">
                <button type="button" className="btn-secondary" disabled={pos <= 0} onClick={() => step(-1)}>
                  Previous
                </button>
                <span className="text-xs text-black/50 dark:text-white/50">
                  {Math.max(pos, 0) + 1} of {topics.length}
                </span>
                <button type="button" className="btn-secondary" disabled={pos >= topics.length - 1} onClick={() => step(1)}>
                  Next
                </button>
              </div>
            </div>
          ) : null}
          <div className={`space-y-3 ${mode === "steps" ? "hidden print:block" : ""}`}>
            {(mode === "list" ? topics : SANGRAHA_QUESTIONS.map((q) => q.no)).map((n) => (
              <Card key={n} no={n} />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
