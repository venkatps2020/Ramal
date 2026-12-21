"use client";
import { useMemo, useState } from "react";
import FigureGlyph from "@/components/FigureGlyph";
import Explain from "@/components/Explain";
import NextCastEntry from "@/components/NextCastEntry";
import { FIGURES } from "@/lib/data/figures";
import type { FigurePattern, PrashnaChart } from "@/lib/types";
import type { FourIds } from "@/lib/engines/casting";
import { TAKRAR_EXPLAIN } from "@/lib/explain";
import { RESEED_FROM, TAKRAR_PAIRS, gradeAttempt, iterateTakrar } from "@/lib/engines/annual-takrar";

const nameOf = (id: number) => FIGURES.find((f) => f.id === id)?.sourceName ?? "?";
const figOf = (pat: FigurePattern) => FIGURES.find((f) => f.pattern.join("") === pat.join(""))!;
const TONE: Record<string, string> = {
  great: "from-amber-500 via-orange-500 to-rose-500",
  good: "from-emerald-600 to-teal-600",
  avg: "from-indigo-600 to-violet-600",
  hard: "from-slate-600 to-slate-800",
};

/** The last Sunday of December of `year`. */
export function lastSundayOfDecember(year: number): Date {
  const d = new Date(year, 11, 31);
  d.setDate(31 - d.getDay());
  return d;
}

function HouseCell({ chart, h, attempt, allMatch }: { chart: PrashnaChart; h: number; attempt: number; allMatch: boolean }) {
  const f = figOf(chart[h]);
  const slot = allMatch ? -1 : RESEED_FROM.indexOf(h);
  const isSeed = h <= 4;
  return (
    <div
      data-testid={`takrar-a${attempt}-h${h}`}
      className={`rounded-lg px-2 py-1.5 text-xs ring-1 ${slot >= 0 ? "bg-amber-50 ring-amber-400 dark:bg-amber-400/10 dark:ring-amber-400/40" : "bg-black/[0.03] ring-black/10 dark:bg-white/5 dark:ring-white/10"}`}
    >
      <p className="font-semibold">
        H{h} {isSeed && <span className="font-normal text-black/50 dark:text-white/50">(seed)</span>}
      </p>
      <div className="mt-1 flex items-center gap-2">
        <FigureGlyph pattern={chart[h]} />
        <span>#{f.id} {nameOf(f.id)}</span>
      </div>
      {slot >= 0 && <p className="mt-1 font-semibold text-amber-800 dark:text-amber-200">→ re-seeds H{slot + 1} of Attempt {attempt + 1}</p>}
    </div>
  );
}

export default function AnnualTakrarTab() {
  const thisYear = new Date().getFullYear();
  const [year, setYear] = useState(thisYear + 1);
  const [seed, setSeed] = useState<FourIds | null>(null);
  const run = useMemo(() => (seed ? iterateTakrar(seed) : null), [seed]);
  const sunday = lastSundayOfDecember(year - 1);
  const grade = run?.convergedAt ? gradeAttempt(run.convergedAt) : null;
  return (
    <section className="card space-y-5">
      <div className="space-y-2 text-sm text-black/70 dark:text-white/70">
        <p>
          Predict how any coming year will unfold. Cast on the <b>last Sunday morning of the outgoing year</b>, when the Surya Nadi (right nostril) is
          active. Sit calmly, hold the intention <i>&ldquo;How will the year {year} unfold for me?&rdquo;</i>, then cast the first chart with dice or the 16 cards.
        </p>
        <label className="flex flex-wrap items-center gap-2 text-xs">
          Year to forecast
          <input
            type="number"
            aria-label="Year to forecast"
            value={year}
            min={1900}
            max={2200}
            onChange={(e) => setYear(Number(e.target.value) || thisYear + 1)}
            className="w-24 rounded-lg border border-black/15 bg-transparent px-2 py-1 text-sm dark:border-white/15"
          />
          <span className="text-black/55 dark:text-white/55">
            Best cast on Sunday {sunday.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}, in the morning.
          </span>
        </label>
        <div className="rounded-xl bg-indigo-50/70 p-3 text-xs ring-1 ring-indigo-100 dark:bg-white/5 dark:ring-white/10">
          <p className="font-semibold">The rule</p>
          <ul className="mt-1 list-disc space-y-0.5 pl-5">
            <li>All four pairs must match at the same time: {TAKRAR_PAIRS.map(([a, b]) => `H${a} = H${b}`).join(", ")}. Matching 1, 2 or 3 pairs does not count.</li>
            <li>
              If any pair fails, do not draw new cards. Build the next attempt from the last chart: new H1 = old H{RESEED_FROM[0]}, H2 = old H{RESEED_FROM[1]}, H3 = old H
              {RESEED_FROM[2]}, H4 = old H{RESEED_FROM[3]}, then expand H5 to H16 again.
            </li>
            <li>Repeat until all four pairs match. The attempt number gives the quality of the year. Ignore Amavasya (#4 Jamaat) and Purnima (#16 Tariq) in H1 or H15 here.</li>
          </ul>
        </div>
      </div>

      <Explain lines={TAKRAR_EXPLAIN} label="How is the forecast worked out?" />
      <div>
        <p className="field-label">Cast Attempt 1 (H1 to H4)</p>
        <div className="mt-2">
          <NextCastEntry initial={[1, 2, 3, 4]} buttonLabel="Run the forecast" onAdd={setSeed} />
        </div>
      </div>

      {run && (
        <div className="space-y-4" data-testid="takrar-result">
          {grade && run.convergedAt && (
            <div className={`rounded-2xl bg-gradient-to-br ${TONE[grade.tone]} p-5 text-white shadow-lg`} data-testid="takrar-grade">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
                Year {year}: converged at Attempt {run.convergedAt}
              </p>
              <p className="mt-1 font-display text-2xl font-semibold">{grade.title}</p>
              <p className="mt-1 text-sm text-white/90">{grade.text}</p>
              <p className="mt-2 text-xs text-white/75">Frequency: {grade.rarity}</p>
              <div className="mt-2 rounded-lg bg-white p-2 text-black/80">
                <Explain lines={[`Attempt ${run.convergedAt} is the first attempt in which H1 = H13, H2 = H10, H3 = H11 and H4 = H14 all hold.`, "The attempt number is read straight from the grading scale (notes, Module 2.3).", ...TAKRAR_EXPLAIN.slice(-1)]} label="Why this grade?" />
              </div>
            </div>
          )}
          {!run.convergedAt && (
            <p className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:bg-amber-400/10 dark:text-amber-200">
              {run.looped ? "The attempts returned to an earlier chart without all four pairs matching." : "No convergence within the attempt limit."} Re-cast Attempt 1.
            </p>
          )}
          {run.attempts.map((a) => (
            <div key={a.attempt} className="rounded-xl p-3 ring-1 ring-black/10 dark:ring-white/10" data-testid={`takrar-attempt-${a.attempt}`}>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-sm font-semibold">
                  Attempt {a.attempt}
                  <span className="ml-2 text-xs font-normal text-black/55 dark:text-white/55">
                    H1 to H4: {a.seed.map((id) => `#${id}`).join(" ")}
                    {a.attempt > 1 && ` (re-seeded from Attempt ${a.attempt - 1}: H${RESEED_FROM.join(", H")})`}
                  </span>
                </p>
                <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${a.allMatch ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-400/15 dark:text-emerald-200" : "bg-rose-100 text-rose-800 dark:bg-rose-400/15 dark:text-rose-200"}`}>
                  {a.allMatch ? "All 4 pairs match" : `${a.pairs.filter((p) => p.match).length} of 4 match`}
                </span>
              </div>
              <div className="mt-2 grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                {a.pairs.map((p) => (
                  <div key={p.a} className={`rounded-lg px-2.5 py-2 text-xs ring-1 ${p.match ? "bg-emerald-50 ring-emerald-200 dark:bg-emerald-400/10 dark:ring-emerald-400/20" : "bg-rose-50 ring-rose-200 dark:bg-rose-400/10 dark:ring-rose-400/20"}`}>
                    <p className="font-semibold">
                      H{p.a} {p.match ? "=" : "≠"} H{p.b}
                    </p>
                    <div className="mt-1 flex items-center gap-2">
                      <FigureGlyph pattern={a.chart[p.a]} />
                      <span>{nameOf(FIGURES.find((f) => f.pattern.join("") === a.chart[p.a].join(""))!.id)}</span>
                    </div>
                    <div className="mt-1 flex items-center gap-2">
                      <FigureGlyph pattern={a.chart[p.b]} />
                      <span>{nameOf(FIGURES.find((f) => f.pattern.join("") === a.chart[p.b].join(""))!.id)}</span>
                    </div>
                  </div>
                ))}
              </div>
              <Explain
                lines={[
                  ...a.pairs.map((p) => `H${p.a} = H${p.b}? ${nameOf(figOf(a.chart[p.a]).id)} vs ${nameOf(figOf(a.chart[p.b]).id)}: ${p.match ? "match" : "no match"}.`),
                  a.allMatch ? "All four pairs match, so the forecast stops here." : "At least one pair failed, so the next attempt is built from this chart (see the re-seed box below).",
                ]}
                label="How were the pairs checked?"
              />
              <p className="field-label mt-3">All 16 houses</p>
              <div className="mt-1 grid grid-cols-2 gap-2 lg:grid-cols-4">
                {[1, 2, 3, 4].map((h) => (
                  <HouseCell key={h} chart={a.chart} h={h} attempt={a.attempt} allMatch={a.allMatch} />
                ))}
              </div>
              <details open className="mt-2" data-testid={`takrar-houses-${a.attempt}`}>
                <summary className="cursor-pointer text-xs font-semibold text-indigo-700 dark:text-indigo-300">Houses 5 to 16</summary>
                <div className="mt-2 grid grid-cols-2 gap-2 lg:grid-cols-4">
                  {[5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16].map((h) => (
                    <HouseCell key={h} chart={a.chart} h={h} attempt={a.attempt} allMatch={a.allMatch} />
                  ))}
                </div>
              </details>
              {!a.allMatch && (
                <div className="mt-2 rounded-lg bg-amber-50 px-3 py-2 text-xs text-amber-900 ring-1 ring-amber-200 dark:bg-amber-400/10 dark:text-amber-200 dark:ring-amber-400/30" data-testid={`takrar-reseed-${a.attempt}`}>
                  <p className="font-semibold">Re-seed for Attempt {a.attempt + 1}</p>
                  <ul className="mt-1 space-y-0.5">
                    {RESEED_FROM.map((src, i) => {
                      const f = figOf(a.chart[src]);
                      return (
                        <li key={src}>
                          new H{i + 1} = old H{src} = #{f.id} {nameOf(f.id)}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
      <p className="text-xs text-black/50 dark:text-white/50">Source: Ramal Notes Revision, Module 2 (Iterative Takrar Annual Forecast Method).</p>
    </section>
  );
}
