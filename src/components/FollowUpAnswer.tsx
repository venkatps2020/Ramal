"use client";

import { useState } from "react";
import FigureGlyph from "@/components/FigureGlyph";
import { FIGURES } from "@/lib/data/figures";
import { sthirFigureFor } from "@/lib/engines/judgement";
import { runPrediction } from "@/lib/engines/predict";
import { WITNESS_GRADE_LABEL } from "@/lib/engines/prediction";
import { plainTiming } from "@/lib/plain-timing";
import type { QuestionSetup } from "@/lib/question-search";
import type { AgamNirgam, PredictionResult } from "@/lib/types";

export function TypeToggle({ value, onChange }: { value: AgamNirgam; onChange: (t: AgamNirgam) => void }) {
  return (
    <span className="flex flex-wrap gap-2 print:hidden">
      {(["AGAM", "NIRGAM"] as AgamNirgam[]).map((t) => (
        <button
          key={t}
          type="button"
          aria-pressed={value === t}
          onClick={() => onChange(t)}
          className={`rounded-lg border px-3 py-1.5 text-sm ${value === t ? "border-indigo-600 bg-indigo-600 text-white" : "border-black/15 bg-white dark:border-white/15 dark:bg-white/5"}`}
        >
          {t === "AGAM" ? "Agam (incoming)" : "Nirgam (outgoing)"}
        </button>
      ))}
    </span>
  );
}

/** One follow-up and its own answer. Open when added; the heading keeps the short answer when it is folded away. */
export default function FollowUpAnswer({
  number,
  text,
  first,
  setup,
  kind,
  body = null,
  onRemove,
}: {
  number?: number;
  text: string;
  first: PredictionResult;
  setup: Pick<QuestionSetup, "house" | "method" | "formulaHouses" | "type">;
  /** For follow-ups that do not ask for Yes or No. */
  kind?: "DIRECTION" | "PLANET" | "TIMING";
  /** A book question answers by its own rule instead. */
  body?: React.ReactNode;
  onRemove?: () => void;
}) {
  const [type, setType] = useState<AgamNirgam>(setup.type);
  const [open, setOpen] = useState(true);
  const r = body
    ? null
    : runPrediction({
        draw: { figureIds: first.motherFigureIds },
        questionHouse: setup.house,
        questionType: type,
        shortTiming: false,
        method: setup.method === "DIRECT" ? "DIRECT" : "AUTO",
        formulaHouses: setup.formulaHouses ?? undefined,
        inqilab: first.inqilabApplied,
      });
  const figure = r?.resultFigure ? sthirFigureFor(r.resultFigure) : null;
  const info = figure ? FIGURES.find((f) => f.id === figure.id) : null;
  const time = r?.timing && !r.timing.unavailable && !r.timing.noPlaceMatch ? plainTiming({ years: r.timing.totalYears, months: r.timing.totalMonths, days: r.timing.totalDays }) : null;
  const headline = !r
    ? ""
    : r.witnessGrade
      ? `Witness grade: ${WITNESS_GRADE_LABEL[r.witnessGrade]}`
      : r.status !== "YES" && r.status !== "NO"
        ? "This cast cannot answer the follow-up."
        : kind === "DIRECTION"
          ? `Direction: ${info?.direction}`
          : kind === "PLANET"
            ? `Planet: ${info?.lord}`
            : kind === "TIMING"
              ? r.status === "NO"
                ? "No. No time is given for a No answer."
                : time
                  ? `In ${time}`
                  : "No time can be read from this chart."
              : r.status === "YES"
                ? "Yes"
                : "No";
  return (
    <details open={open} onToggle={(e) => setOpen(e.currentTarget.open)} className="rounded-xl p-4 ring-1 ring-violet-300 dark:ring-violet-400/40" data-testid="follow-up">
      <summary className="cursor-pointer">
        <span className="text-xs font-semibold uppercase tracking-wide text-violet-800 dark:text-violet-200">Follow-up{number ? ` ${number}` : " question"}</span>
        <span className="mt-1 block text-base font-semibold">{text}</span>
        {!open && headline && <span className="block text-sm font-semibold text-violet-800 dark:text-violet-200">{headline}</span>}
      </summary>
      <div className="mt-2 space-y-2">
        {body ?? (
          <>
            <TypeToggle value={type} onChange={setType} />
            <p className="rounded-lg bg-violet-50 px-3 py-2 text-xl font-bold dark:bg-violet-400/10" data-testid="follow-up-answer">
              {headline}
            </p>
            {!kind && time && r?.status === "YES" && <p className="text-sm">Timing: {time}</p>}
            {r?.resultFigure && figure && (
              <p className="flex flex-wrap items-center gap-2 text-sm" data-testid="follow-up-sum">
                Read as {type === "AGAM" ? "Agam" : "Nirgam"}: House {r.formulaHouses.join(" + House ")} =
                <FigureGlyph pattern={r.resultFigure} className="text-[#4f46e5] dark:text-[#a5b4fc]" />
                {figure.sourceName}
              </p>
            )}
          </>
        )}
        {onRemove && (
          <button type="button" onClick={onRemove} className="text-xs font-semibold text-rose-700 underline print:hidden dark:text-rose-300">
            Remove this follow-up
          </button>
        )}
      </div>
    </details>
  );
}
