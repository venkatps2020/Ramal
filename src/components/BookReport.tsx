"use client";

import Link from "next/link";
import { useState } from "react";
import RuleCard from "@/components/RuleCard";
import PrashnaKundaliChart from "@/components/PrashnaKundaliChart";
import ChartExplanation from "@/components/ChartExplanation";
import { BanNotice, InqilabCharts } from "@/components/InqilabFlow";
import { FIGURES } from "@/lib/data/figures";
import { isClassRule } from "@/lib/book-questions";
import type { ClassicalRule } from "@/lib/data/house-rules";
import type { PredictionResult } from "@/lib/types";

/** The report for one of the book's questions: the book's answer, then the chart it was read on. */
export default function BookReport({
  rule,
  result,
  figureIds,
  gender,
  onInqilab,
  onPrint,
  onAskAnother,
}: {
  rule: ClassicalRule;
  result: PredictionResult;
  figureIds: [number, number, number, number];
  gender: "FEMALE" | "MALE" | null;
  onInqilab: () => void;
  onPrint: () => void;
  onAskAnother: () => void;
}) {
  const [chartOpen, setChartOpen] = useState(false);
  const readable = result.chart && result.status !== "CANT_PREDICT_TODAY" && result.status !== "CALCULATION_ERROR";
  return (
    <div className="space-y-6" data-testid="book-report">
      <p className="hidden text-xs print:block">
        Question: {rule.question} -- Cards {figureIds.map((id) => `${id} ${FIGURES.find((f) => f.id === id)!.sourceName}`).join(", ")} -- {new Date().toLocaleString()}
      </p>
      <div className="flex flex-wrap gap-2 print:hidden">
        <Link href={`/houses/${rule.house}?cast=${figureIds.join(",")}`} className="btn-secondary">
          House {rule.house} page with this chart
        </Link>
        <button type="button" onClick={onPrint} className="btn-secondary">
          Export PDF
        </button>
        <a href="#saved-readings" className="self-center text-xs font-semibold text-indigo-600 underline dark:text-indigo-300">
          Save this reading
        </a>
      </div>
      <BanNotice result={result} onInqilab={onInqilab} />
      {readable && (
        <div id="rep-answer" className="scroll-mt-24">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.18em] text-indigo-700 dark:text-indigo-300">{isClassRule(rule) ? "The answer taught in class" : "The book's answer"}</p>
          <RuleCard rule={rule} chart={result.chart!} open initialGender={gender} />
        </div>
      )}
      <button type="button" onClick={() => setChartOpen((v) => !v)} aria-expanded={chartOpen} className="btn-secondary w-full print:hidden" data-testid="working-toggle">
        {chartOpen ? "Hide the chart" : "Show the chart this was read on"}
      </button>
      <div className={chartOpen ? "" : "hidden print:block"}>
        {result.inqilabApplied ? (
          <div>
            <InqilabCharts result={result} />
            <ChartExplanation chart={result.chart!} motherIds={result.motherFigureIds} inqilab />
          </div>
        ) : (
          result.chart && (
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">16-place Prashna Kundali</h3>
              <div className="mt-2">
                <PrashnaKundaliChart chart={result.chart} />
              </div>
              <ChartExplanation chart={result.chart} motherIds={result.motherFigureIds} />
            </div>
          )
        )}
      </div>
      <button type="button" onClick={onAskAnother} className="btn-primary w-full print:hidden">
        New question
      </button>
    </div>
  );
}
