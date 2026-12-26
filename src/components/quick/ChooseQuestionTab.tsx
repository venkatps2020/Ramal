"use client";
import { QUESTION_COUNT } from "@/lib/data/all-questions";
import Link from "next/link";
import { useMemo, useState } from "react";
import Explain from "@/components/Explain";
import NextCastEntry from "@/components/NextCastEntry";
import QuestionPicker from "@/components/QuestionPicker";
import RuleCard from "@/components/RuleCard";
import SelectedQuestion from "@/components/SelectedQuestion";
import { bookRule } from "@/lib/book-questions";
import type { FourIds } from "@/lib/engines/casting";
import { WITNESS_GRADE_LABEL } from "@/lib/engines/prediction";
import { runPrediction } from "@/lib/engines/predict";
import { explainResult } from "@/lib/explain";
import type { QuestionSetup } from "@/lib/question-search";
import type { PredictionResult } from "@/lib/types";

const STATUS_LABEL: Record<PredictionResult["status"], string> = { YES: "Yes", NO: "No", CANT_PREDICT_TODAY: "Can't Predict Today", CALCULATION_ERROR: "Calculation Error" };
const tone = (r: PredictionResult) =>
  r.witnessGrade
    ? r.witnessGrade === "ROCK_SOLID" ? "from-emerald-500 to-teal-600" : "from-amber-500 to-orange-500"
    : r.status === "YES" ? "from-emerald-500 to-teal-600" : "from-rose-500 to-pink-600";

/** Choose the question (the standard questions, 102 scenarios, 124 relationships, keyword search), cast, get a quick answer. */
export default function ChooseQuestionTab() {
  const [setup, setSetup] = useState<QuestionSetup | null>(null);
  const [ids, setIds] = useState<FourIds | null>(null);
  const result = useMemo(
    () =>
      setup && ids
        ? runPrediction({ draw: { figureIds: ids }, questionHouse: setup.house, questionType: setup.type, shortTiming: false, method: setup.method === "DIRECT" ? "DIRECT" : "AUTO", formulaHouses: setup.formulaHouses ?? undefined })
        : null,
    [setup, ids]
  );
  // A book question is answered by the book's rule alone, never by the general Yes/No (as in the full reading).
  const rule = bookRule(setup?.questionKey);
  const params = new URLSearchParams();
  if (setup?.questionKey) params.set("q", setup.questionKey);
  else if (setup?.scenarioIndex !== null && setup?.scenarioIndex !== undefined) params.set("s", String(setup.scenarioIndex));
  else if (setup?.topicNo) params.set("t", String(setup.topicNo));
  if (ids) params.set("cast", ids.join(","));
  const t = result?.timing && !result.timing.unavailable ? result.timing : null;
  return (
    <section className="card space-y-4">
      <div>
        <p className="field-label">1. Choose the question</p>
        <p className="mt-0.5 text-xs text-black/55 dark:text-white/55">Pick from {QUESTION_COUNT} standard questions, 102 scenarios and 124 relationships, or search by keyword.</p>
      </div>
      {setup && (
        <SelectedQuestion label={setup.label} questionKey={setup.questionKey} scenarioIndex={setup.scenarioIndex} house={setup.house} type={setup.type} formulaHouses={setup.formulaHouses} onClear={() => { setSetup(null); }} />
      )}
      <QuestionPicker onPick={setSetup} compact={Boolean(setup)} />
      {setup && (
        <div className="space-y-3">
          <p className="field-label">2. Cast four figures</p>
          <NextCastEntry initial={[1, 2, 3, 4]} buttonLabel="Get the answer" onAdd={setIds} />
        </div>
      )}
      {setup && ids && result && (
        <div className="space-y-3" data-testid="quick-question-result">
          {result.status === "CANT_PREDICT_TODAY" || result.status === "CALCULATION_ERROR" ? (
            <p className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:bg-amber-400/10 dark:text-amber-200">
              {result.status === "CANT_PREDICT_TODAY" ? "Do not give an answer with this cast (four identical symbols in Place 1 or 15). Cast again, or open the full reading to use Inqilab." : "This cast could not be calculated. Cast again."}
            </p>
          ) : rule && result.chart ? (
            <RuleCard key={`${rule.key}:${ids.join(",")}`} rule={rule} chart={result.chart} open />
          ) : (
            <div className={`flex items-center gap-4 rounded-2xl bg-gradient-to-r px-5 py-4 text-white shadow-lg ${tone(result)}`}>
              <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/20 text-2xl font-bold">
                {result.witnessGrade ? (result.witnessGrade === "ROCK_SOLID" ? "\u2713" : "~") : result.status === "YES" ? "\u2713" : "\u2715"}
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">{result.witnessGrade ? "Witness house" : "Answer"}</p>
                <p className="text-2xl font-bold leading-tight">{result.witnessGrade ? `Witness grade: ${WITNESS_GRADE_LABEL[result.witnessGrade]}` : `Final Outcome: ${STATUS_LABEL[result.status]}`}</p>
                {result.sthanBali && <p className="text-sm text-white/85">Sthan Bali: the house&apos;s own figure, a strong Yes.</p>}
                {t && (result.status === "YES" || result.witnessGrade === "ROCK_SOLID") && !t.noPlaceMatch && (
                  <p className="text-sm text-white/90">Timing: {t.totalYears}y {t.totalMonths}m {t.totalDays}d</p>
                )}
              </div>
            </div>
          )}
          {!rule && <Explain lines={explainResult(result, setup.house, setup.type)} label="Why this answer?" />}
          <Link href={`/new-prediction?${params.toString()}`} className="btn-secondary inline-flex">
            Open the full reading
          </Link>
        </div>
      )}
    </section>
  );
}
