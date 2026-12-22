"use client";
import { useMemo, useState } from "react";
import NextCastEntry from "@/components/NextCastEntry";
import { patternToFigureId, type FourIds } from "@/lib/engines/casting";
import { bracketSession, compareOptions, dobSession, figureLabel, MONTHS } from "@/lib/engines/multi-cast";
import type { ProcedureSession } from "@/lib/engines/procedures";
import type { PrashnaChart } from "@/lib/types";

const box = "mt-3 space-y-3 rounded-lg border border-black/10 p-3 dark:border-white/10";
const h4 = "text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80";
const input = "rounded-lg border border-black/15 bg-transparent px-2 py-1 text-sm dark:border-white/15";
const castText = (ids: FourIds) => `(Card 4 to 1) ${[3, 2, 1, 0].map((i) => `#${ids[i]}`).join(" ")}`;

/** The mother figures of the chart already calculated on the page (its first cast). */
export function motherIds(chart: PrashnaChart): FourIds {
  return [1, 2, 3, 4].map((h) => patternToFigureId(chart[h])) as FourIds;
}

/** Records the further casts a guided procedure needs (one per option or per step) and shows the running result. */
export default function ProcedureSessionTool({ session, chart }: { session: ProcedureSession; chart: PrashnaChart }) {
  const first = motherIds(chart);
  return (
    <>
      <p className="mt-3 text-xs font-medium text-amber-700 dark:text-amber-400">
        App heuristic, confirmed by the owner: not a verbatim book rule.
      </p>
      {session.kind === "COMPARE" ? (
        <ComparisonTool house={session.house} formula={session.formula} first={first} />
      ) : session.kind === "BRACKET" ? (
        <BracketTool first={first} />
      ) : (
        <DobTool first={first} />
      )}
    </>
  );
}

// ---------------------------------------------------------------------------- comparison
function ComparisonTool({ house, formula, first }: { house: number; formula: number[]; first: FourIds }) {
  const [options, setOptions] = useState<Array<{ label: string; ids: FourIds }>>([{ label: "Option A", ids: first }]);
  const r = useMemo(() => compareOptions(house, formula, options), [house, formula, options]);
  const nextLabel = `Option ${String.fromCharCode(65 + options.length)}`;
  return (
    <div className={box} data-testid="comparison-tool">
      <h4 className={h4}>Compare the options (one cast each)</h4>
      <p className="text-xs text-black/60 dark:text-white/60">
        The cast above is Option A. For each further option, ask the same question about that option alone, cast again,
        and record it here.
      </p>
      <ul className="space-y-1.5 text-sm">
        {options.map((o, i) => (
          <li key={i} className="flex flex-wrap items-center gap-2">
            <input
              aria-label={`Name of option ${i + 1}`}
              value={o.label}
              onChange={(e) => setOptions((prev) => prev.map((x, j) => (j === i ? { ...x, label: e.target.value } : x)))}
              className={`${input} w-40`}
            />
            <span className="text-black/60 dark:text-white/60">{r.lines[i].slice(o.label.length + 2)}</span>
            {i > 0 && (
              <button type="button" onClick={() => setOptions((prev) => prev.filter((_, j) => j !== i))} className="text-xs text-red-700 underline dark:text-red-400">
                remove
              </button>
            )}
            {r.leaders.length === 1 && r.leaders[0] === i && options.length > 1 && (
              <span className="rounded-lg bg-emerald-700/10 px-1.5 text-xs font-medium text-emerald-700 dark:text-emerald-400">better</span>
            )}
          </li>
        ))}
      </ul>
      <p className="font-semibold" data-testid="comparison-headline">{r.headline}</p>
      {options.length < 4 && (
        <div>
          <h4 className={h4}>Cast for {nextLabel}</h4>
          <NextCastEntry initial={options[options.length - 1].ids} buttonLabel={`Record ${nextLabel}`} onAdd={(ids) => setOptions((prev) => [...prev, { label: nextLabel, ids }])} />
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------- numeric bracketing
function BracketTool({ first }: { first: FourIds }) {
  const [firstValue, setFirstValue] = useState("");
  const [stepText, setStepText] = useState("10");
  const [resText, setResText] = useState("1");
  const [later, setLater] = useState<Array<{ value: number; ids: FourIds }>>([]);
  const [nextText, setNextText] = useState("");
  const step = Number(stepText) > 0 ? Number(stepText) : 10;
  const resolution = Number(resText) > 0 ? Number(resText) : 1;
  const v0 = firstValue.trim() === "" ? NaN : Number(firstValue);
  const steps = Number.isFinite(v0) ? [{ value: v0, ids: first }, ...later] : [];
  const r = bracketSession(steps, { step, resolution });
  const nextValue = nextText.trim() === "" ? r.next : Number(nextText);
  return (
    <div className={box} data-testid="bracket-tool">
      <h4 className={h4}>Bracketing session (one cast per value)</h4>
      <div className="flex flex-wrap gap-3 text-sm">
        <label className="flex items-center gap-1.5">
          Value asked with the cast above
          <input aria-label="First value" inputMode="decimal" value={firstValue} onChange={(e) => setFirstValue(e.target.value)} className={`${input} w-24`} placeholder="e.g. 250" />
        </label>
        <label className="flex items-center gap-1.5">
          First jump
          <input aria-label="First jump" inputMode="decimal" value={stepText} onChange={(e) => setStepText(e.target.value)} className={`${input} w-16`} />
        </label>
        <label className="flex items-center gap-1.5">
          Smallest difference
          <input aria-label="Smallest difference" inputMode="decimal" value={resText} onChange={(e) => setResText(e.target.value)} className={`${input} w-16`} />
        </label>
      </div>
      {r.rows.length > 0 && (
        <ol className="list-decimal space-y-0.5 pl-5 text-sm">
          {r.rows.map((row, i) => (
            <li key={i}>
              {row.value}: cast {castText(row.ids)} --{" "}
              {row.unreadable ? <span className="text-red-700 dark:text-red-400">{row.unreadable}</span> : `House 5 ${figureLabel(row.h5Id!)}, ${row.yes ? "Line = Yes (reached)" : "Dot = No (not reached)"}`}
            </li>
          ))}
        </ol>
      )}
      <p className="font-semibold" data-testid="bracket-headline">{r.headline}</p>
      {r.rows.length > 0 && !r.done && !r.contradiction && (
        <div>
          <h4 className={h4}>Next question</h4>
          <label className="mb-2 flex items-center gap-1.5 text-sm">
            Value to ask
            <input aria-label="Next value" inputMode="decimal" value={nextText} onChange={(e) => setNextText(e.target.value)} placeholder={r.next !== null ? String(r.next) : ""} className={`${input} w-24`} />
          </label>
          <NextCastEntry
            initial={steps.length ? steps[steps.length - 1].ids : first}
            buttonLabel={`Record the cast for ${nextValue ?? "this value"}`}
            onAdd={(ids) => {
              if (nextValue === null || !Number.isFinite(nextValue)) return;
              setLater((prev) => [...prev, { value: nextValue, ids }]);
              setNextText("");
            }}
          />
        </div>
      )}
      {later.length > 0 && (
        <button type="button" onClick={() => setLater((prev) => prev.slice(0, -1))} className="text-xs underline">
          Undo the last cast
        </button>
      )}
      <p className="text-xs text-black/50 dark:text-white/50">
        Notes 5.2.3: cross-check the result by bracketing the opposition&apos;s seats (or the other side&apos;s score) the same way.
      </p>
    </div>
  );
}

// ---------------------------------------------------------------------------- unknown date of birth
function DobTool({ first }: { first: FourIds }) {
  const [yearText, setYearText] = useState("");
  const [later, setLater] = useState<FourIds[]>([]);
  const year = /^\d{4}$/.test(yearText.trim()) ? Number(yearText) : null;
  const r = year !== null ? dobSession(year, [{ ids: first }, ...later.map((ids) => ({ ids }))]) : null;
  return (
    <div className={box} data-testid="dob-tool">
      <h4 className={h4}>Date-of-birth elimination (one cast per question)</h4>
      <label className="flex items-center gap-1.5 text-sm">
        Tentative birth year
        <input aria-label="Tentative birth year" inputMode="numeric" value={yearText} onChange={(e) => setYearText(e.target.value)} placeholder="e.g. 1976" className={`${input} w-20`} />
      </label>
      {year === null ? (
        <p className="text-xs text-black/60 dark:text-white/60">
          Enter the tentative year. The cast above then answers &quot;Was the querent born in that year?&quot;; the session asks
          the remaining questions one cast at a time.
        </p>
      ) : (
        <>
          <ol className="list-decimal space-y-0.5 pl-5 text-sm">
            {r!.rows.map((row, i) => (
              <li key={i}>
                {row.question} Cast {castText(row.ids)} --{" "}
                {row.unreadable ? <span className="text-red-700 dark:text-red-400">{row.unreadable}</span> : `House 5 ${figureLabel(row.h5Id!)}: ${row.yes ? "Line = Yes" : "Dot = No"}`}
              </li>
            ))}
          </ol>
          {r!.lines.length > 0 && (
            <ul className="space-y-0.5 text-sm text-black/70 dark:text-white/70">
              {r!.lines.map((l, i) => (
                <li key={i}>{l}</li>
              ))}
            </ul>
          )}
          <p className="font-semibold" data-testid="dob-headline">{r!.headline}</p>
          {r!.nextQuestion && (
            <div>
              <h4 className={h4}>Next question: {r!.nextQuestion.question}</h4>
              <NextCastEntry initial={later.length ? later[later.length - 1] : first} onAdd={(ids) => setLater((prev) => [...prev, ids])} />
            </div>
          )}
          {later.length > 0 && (
            <button type="button" onClick={() => setLater((prev) => prev.slice(0, -1))} className="text-xs underline">
              Undo the last cast
            </button>
          )}
          {r!.month !== null && r!.stage === "DONE" && (
            <p className="text-xs text-black/50 dark:text-white/50">
              {MONTHS[r!.month - 1]} has {new Date(r!.year!, r!.month, 0).getDate()} days in {r!.year}; only those dates were tested.
            </p>
          )}
        </>
      )}
    </div>
  );
}
