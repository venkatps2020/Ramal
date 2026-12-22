"use client";
import { useState } from "react";
import FigureGlyph from "@/components/FigureGlyph";
import PrashnaKundaliChart from "@/components/PrashnaKundaliChart";
import Explain from "@/components/Explain";
import { banReasons, banSentence } from "@/lib/engines/ban";
import { explainAddition, figureText } from "@/lib/explain";
import type { PrashnaChart, PredictionResult } from "@/lib/types";

/**
 * The Amavasya / Purnima ban and the Inqilab re-cast (notes 2.4; labels per Final Ramal book p. 98).
 *  1. Blocked chart: refuse to answer and say why.
 *  2. "I still want to proceed" -> ask whether to use the Inqilab method.
 *  3. Yes -> `onInqilab()` re-runs the prediction with Inqilab. No -> postpone.
 * After a re-cast the parent renders this with `result.inqilabApplied`, and it shows the original 16 Shakals, the
 * formula for each new H1-H4, and the new 16 Shakals below; if the ban repeats, the reading is abandoned.
 */
export function BanNotice({ result, onInqilab }: { result: PredictionResult; onInqilab: () => void }) {
  const [step, setStep] = useState<"REFUSED" | "ASK" | "POSTPONED">("REFUSED");
  if (result.status !== "CANT_PREDICT_TODAY" || result.inqilabApplied || !result.chart) return null;
  const reasons = banReasons(result.chart);
  return (
    <div className="space-y-3 rounded-lg border border-amber-600/40 bg-amber-500/10 p-4 text-sm print:hidden">
      <p className="font-semibold text-amber-900 dark:text-amber-200">Do not give an answer today.</p>
      <ul className="space-y-0.5 text-amber-900 dark:text-amber-200">
        {reasons.map((r) => (
          <li key={r.place}>{banSentence(r)}</li>
        ))}
      </ul>
      <p className="text-xs text-black/60 dark:text-white/60">
        A chart with four identical symbols in Place 1 or Place 15 is not read that day; Jamaat indicates Amavasya and
        Tariq indicates Purnima (Final Ramal book p. 98). Come back tomorrow.
      </p>
      {step === "REFUSED" && (
        <button
          type="button"
          onClick={() => setStep("ASK")}
          className="rounded-lg border border-amber-700/40 px-3 py-1.5 text-xs uppercase tracking-wide text-amber-900 hover:bg-amber-500/10 dark:text-amber-200"
        >
          I still want to proceed
        </button>
      )}
      {step === "ASK" && (
        <div className="space-y-2 rounded-lg border border-amber-700/30 p-3">
          <p className="font-medium">Do you want to use the Inqilab method?</p>
          <p className="text-xs text-black/60 dark:text-white/60">
            Inqilab makes four new Mother Figures from this chart: new H1 = H13 + H1, new H2 = H14 + H4, new H3 = H15 + H7,
            new H4 = H16 + H10. The 16 places are then built again from them. It may be used only once; if the ban
            repeats, the reading is abandoned (notes 2.4).
          </p>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={onInqilab}
              className="rounded-lg bg-[#4f46e5] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#4338ca]"
            >
              Yes, use Inqilab
            </button>
            <button
              type="button"
              onClick={() => setStep("POSTPONED")}
              className="rounded-lg border border-black/15 px-3 py-1.5 text-xs dark:border-white/15"
            >
              No, postpone
            </button>
          </div>
        </div>
      )}
      {step === "POSTPONED" && <p className="font-medium">Reading postponed. Cast again tomorrow.</p>}
    </div>
  );
}

/** Original chart, the four Inqilab formulas, and the re-cast chart below. Renders nothing unless Inqilab was applied. */
export function InqilabCharts({ result }: { result: PredictionResult }) {
  if (!result.inqilabApplied || !result.originalChart || !result.chart || !result.inqilabSteps) return null;
  const original: PrashnaChart = result.originalChart;
  const stillBlocked = result.status === "CANT_PREDICT_TODAY";
  return (
    <div className="space-y-5">
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">Inqilab: new Mother Figures H1 to H4</h3>
        <div className="mt-2 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {result.inqilabSteps.map((s) => (
            <div key={s.newHouse} className="rounded-lg border border-black/10 p-3 text-sm dark:border-white/10">
              <div className="font-mono text-xs font-semibold">
                New H{s.newHouse} = H{s.a} + H{s.b}
              </div>
              <div className="mt-2 flex items-center justify-between gap-1 text-[#4f46e5] dark:text-[#a5b4fc]">
                <span className="flex flex-col items-center text-xs">
                  <FigureGlyph pattern={s.aFigure} />H{s.a}
                </span>
                <span>+</span>
                <span className="flex flex-col items-center text-xs">
                  <FigureGlyph pattern={s.bFigure} />H{s.b}
                </span>
                <span>=</span>
                <span className="flex flex-col items-center text-xs font-semibold">
                  <FigureGlyph pattern={s.result} />#{s.resultId}
                </span>
              </div>
              <div className="mt-1 text-xs">{figureText(s.result)}</div>
              <Explain lines={explainAddition(s.aFigure, s.bFigure, `H${s.a}`, `H${s.b}`)} label="Show the addition" />
            </div>
          ))}
        </div>
      </div>
      <div className="grid gap-5 xl:grid-cols-2">
        <div className="min-w-0">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">
            New 16 Shakals after Inqilab (read for the answer)
          </h3>
          <div className="mt-2 overflow-x-auto">
            <PrashnaKundaliChart chart={result.chart} />
          </div>
        </div>
        <div className="min-w-0 opacity-90" data-testid="inqilab-old-chart">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-black/55 dark:text-white/55">
            Old 16 Shakals, for reference (not read: {banReasons(original).map((r) => `${r.moonPhase}, Place ${r.place}`).join("; ")})
          </h3>
          <div className="mt-2 overflow-x-auto">
            <PrashnaKundaliChart chart={original} />
          </div>
        </div>
      </div>
      {stillBlocked && (
        <div className="rounded-lg border border-red-600/40 bg-red-600/10 p-4 text-sm">
          <p className="font-semibold text-red-800 dark:text-red-300">The ban repeats after Inqilab: abandon the reading.</p>
          <ul className="mt-1 space-y-0.5">
            {banReasons(result.chart).map((r) => (
              <li key={r.place}>{banSentence(r)}</li>
            ))}
          </ul>
          <p className="mt-1 text-xs text-black/60 dark:text-white/60">Inqilab may be used only once (notes 2.4).</p>
        </div>
      )}
    </div>
  );
}
