"use client";
import { useMemo, useState } from "react";
import { FIGURES } from "@/lib/data/figures";
import { patternToFigureId } from "@/lib/engines/casting";
import { runPrediction } from "@/lib/engines/predict";
import { strengthReport } from "@/lib/engines/strength";
import { readingStrength } from "@/lib/confidence";
import { approxDate, plainTiming } from "@/lib/plain-timing";
import { WITNESS_GRADE_LABEL } from "@/lib/engines/prediction";
import type { SavedReading } from "@/lib/saved-readings";

const figName = (id: number) => FIGURES.find((f) => f.id === id)?.sourceName ?? "?";

function summarise(r: SavedReading) {
  const res = runPrediction({
    draw: { figureIds: r.figureIds },
    questionHouse: r.questionHouse,
    questionType: r.questionType,
    shortTiming: r.shortTiming,
    method: r.method,
    formulaHouses: r.formulaHouses ?? undefined,
  });
  const sr = res.chart && res.resultFigure ? strengthReport(res.chart, r.questionHouse, res.resultFigure) : null;
  const strength = sr ? readingStrength(res, { supports: sr.supports, weakens: sr.weakens, total: sr.factors.length }) : null;
  let timing = "-";
  if (res.status === "YES") {
    if (r.shortTiming && res.quickDuration?.unitLabel) timing = `within about ${res.quickDuration.count} ${res.quickDuration.unitLabel}`;
    else if (res.timing && !res.timing.unavailable && !res.timing.noPlaceMatch) {
      const t = { years: res.timing.totalYears, months: res.timing.totalMonths, days: res.timing.totalDays };
      timing = `${plainTiming(t)} (${approxDate(t)})`;
    } else timing = "no exact time";
  }
  return {
    cast: r.figureIds.map(figName).join(", "),
    house: `House ${r.questionHouse}${r.formulaHouses ? ` (${r.formulaHouses.map((h) => `H${h}`).join(" + ")})` : ""}, ${r.questionType === "AGAM" ? "Agam (incoming)" : "Nirgam (outgoing)"}`,
    deciding: res.resultFigure ? figName(patternToFigureId(res.resultFigure)) : "-",
    answer: res.witnessGrade ? WITNESS_GRADE_LABEL[res.witnessGrade] : res.status === "YES" ? "Yes" : res.status === "NO" ? "No" : "No answer today",
    strength: strength ? `${strength.label}: ${strength.detail}` : "-",
    timing,
  };
}

/** Two saved readings side by side, recalculated from their saved inputs (so it always matches the current rules). */
export default function CompareReadings({ list }: { list: SavedReading[] }) {
  const [a, setA] = useState("");
  const [b, setB] = useState("");
  const ra = list.find((x) => x.id === a);
  const rb = list.find((x) => x.id === b);
  const sa = useMemo(() => (ra ? summarise(ra) : null), [ra]);
  const sb = useMemo(() => (rb ? summarise(rb) : null), [rb]);
  if (list.length < 2) return null;
  const rows: [string, keyof NonNullable<typeof sa>][] = [
    ["Four starting figures (House 1 to 4)", "cast"],
    ["Question house", "house"],
    ["Deciding figure", "deciding"],
    ["Answer", "answer"],
    ["How firm", "strength"],
    ["Expected time", "timing"],
  ];
  const sel = (value: string, set: (v: string) => void, label: string) => (
    <select aria-label={label} value={value} onChange={(e) => set(e.target.value)} className="w-full rounded-lg border border-black/15 bg-transparent px-2 py-1.5 text-sm dark:border-white/15">
      <option value="">Choose a saved reading</option>
      {list.map((r) => (
        <option key={r.id} value={r.id}>
          {r.name} ({r.answer})
        </option>
      ))}
    </select>
  );
  return (
    <div className="rounded-2xl bg-white p-4 ring-1 ring-black/10 dark:bg-white/[0.03] dark:ring-white/10" data-testid="compare-readings">
      <p className="text-sm font-semibold">Compare two readings</p>
      <p className="text-xs text-black/55 dark:text-white/55">Pick two saved readings to see them side by side, for example two options for the same question.</p>
      <div className="mt-2 grid gap-2 sm:grid-cols-2">
        {sel(a, setA, "First reading")}
        {sel(b, setB, "Second reading")}
      </div>
      {sa && sb && (
        <div className="mt-3 overflow-x-auto">
          <table className="w-full min-w-[560px] text-sm">
            <thead>
              <tr className="border-b border-black/10 text-left text-xs uppercase tracking-wide text-black/50 dark:border-white/10 dark:text-white/50">
                <th className="px-2 py-1"></th>
                <th className="px-2 py-1">{ra!.name}</th>
                <th className="px-2 py-1">{rb!.name}</th>
              </tr>
            </thead>
            <tbody>
              {rows.map(([label, key]) => (
                <tr key={key} className="border-b border-black/5 align-top last:border-0 dark:border-white/5">
                  <th className="px-2 py-1.5 text-left text-xs font-semibold text-black/60 dark:text-white/60">{label}</th>
                  <td className="px-2 py-1.5">{sa[key]}</td>
                  <td className="px-2 py-1.5">{sb[key]}</td>
                </tr>
              ))}
            </tbody>
          </table>
          {sa.answer === sb.answer && sa.answer !== "-" && <p className="mt-2 text-xs text-black/55 dark:text-white/55">Both readings give the same answer; compare the strength and the time to choose between them.</p>}
        </div>
      )}
    </div>
  );
}
