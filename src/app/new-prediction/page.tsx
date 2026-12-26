"use client";

import { useEffect, useRef, useState } from "react";
import { runPrediction } from "@/lib/engines/predict";
import { sthirFigureFor } from "@/lib/engines/judgement";
import { FIGURES } from "@/lib/data/figures";
import { clearHistory, loadHistory, saveHistoryEntry, type HistoryEntry } from "@/lib/history";
import FigureGlyph from "@/components/FigureGlyph";
import HouseCombobox from "@/components/HouseCombobox";
import HouseDetailPanel from "@/components/HouseDetailPanel";
import PrashnaKundaliChart from "@/components/PrashnaKundaliChart";
import JudgementResults from "@/components/JudgementResults";
import QuestionPicker from "@/components/QuestionPicker";
import SelectedQuestion from "@/components/SelectedQuestion";
import StrengthPanel from "@/components/StrengthPanel";
import RemedyHints from "@/components/RemedyHints";
import BeforeCasting from "@/components/BeforeCasting";
import CastingDayMessage from "@/components/CastingDayMessage";
import { vijadahTiming } from "@/lib/engines/quick-methods";
import ChainCalculator from "@/components/ChainCalculator";
import CastInputs from "@/components/CastInputs";
import DiceEntry from "@/components/DiceEntry";
import PrastarPanel from "@/components/PrastarPanel";
import GuidedProcedurePanel from "@/components/GuidedProcedurePanel";
import ScenarioPanel from "@/components/ScenarioPanel";
import WitnessHousePanel from "@/components/WitnessHousePanel";
import { isWitnessHouse } from "@/lib/witness-houses";
import { WITNESS_GRADE_LABEL } from "@/lib/engines/prediction";
import { scenarioSetupToQuestion, setupForTopic, type QuestionSetup } from "@/lib/question-search";
import { displayNo, ALL_QUESTIONS } from "@/lib/data/all-questions";
import { LAST_CAST_KEY } from "@/lib/house-page-helpers";
import BookReport from "@/components/BookReport";
import FollowUps from "@/components/FollowUps";
import { bookRule } from "@/lib/book-questions";
import { readRule } from "@/lib/engines/house-rules";
import Link from "next/link";
import HistorySummary from "@/components/HistorySummary";
import SavedReadings from "@/components/SavedReadings";
import type { SavedReading } from "@/lib/saved-readings";
import Explain from "@/components/Explain";
import Term from "@/components/Term";
import { plainSummary } from "@/lib/plain-summary";
import { approxDate, plainTiming } from "@/lib/plain-timing";
import { figureOneLiner, houseOneLiner } from "@/lib/plain-figure";
import { readingStrength, resultIsInauspicious } from "@/lib/confidence";
import { strengthReport } from "@/lib/engines/strength";
import { buildShareText } from "@/lib/share-text";
import ChartExplanation from "@/components/ChartExplanation";
import { BanNotice, InqilabCharts } from "@/components/InqilabFlow";
import { explainCastCard, explainQuickDuration, explainResult, explainTiming } from "@/lib/explain";
import { buildPredictionCsv, downloadTextFile } from "@/lib/export";
import type { AgamNirgam, FigurePattern, PredictionResult } from "@/lib/types";

const STATUS_LABEL: Record<PredictionResult["status"], string> = {
  YES: "Yes",
  NO: "No",
  CANT_PREDICT_TODAY: "Can't Predict Today",
  CALCULATION_ERROR: "Calculation Error",
};

/** Colour of the outcome banner: green for Yes / rock-solid, rose for No, amber for an average witness grade. */
function outcomeTone(r: PredictionResult): string {
  if (r.witnessGrade) return r.witnessGrade === "ROCK_SOLID" ? "bg-gradient-to-r from-emerald-500 to-teal-600" : "bg-gradient-to-r from-amber-500 to-orange-500";
  return r.status === "YES" ? "bg-gradient-to-r from-emerald-500 to-teal-600" : "bg-gradient-to-r from-rose-500 to-pink-600";
}
const STATUS_STYLE: Record<PredictionResult["status"], string> = {
  YES: "bg-emerald-600/10 text-emerald-800 border-emerald-600/30 dark:text-emerald-300",
  NO: "bg-black/5 text-black/70 border-black/20 dark:bg-white/5 dark:text-white/70 dark:border-white/20",
  CANT_PREDICT_TODAY: "bg-amber-500/10 text-amber-800 border-amber-500/30 dark:text-amber-300",
  CALCULATION_ERROR: "bg-red-600/10 text-red-800 border-red-600/30 dark:text-red-300",
};

function figureById(id: number) {
  return FIGURES.find((f) => f.id === id)!;
}

function shakalName(pattern: FigurePattern | null): string {
  if (!pattern) return "?";
  return sthirFigureFor(pattern)?.sourceName ?? "?";
}

function randomFigureId(): number {
  return Math.floor(Math.random() * 16) + 1;
}

type MethodChoice = "AUTO" | "ADD_H1" | "DIRECT";
type CastMethod = "CARDS" | "DICE" | "NUMBERS" | "DIGITS" | "CIRCLES";
/** House 1 at the right edge: the notes read H1 to H4 from right to left. */
const RIGHT_TO_LEFT = [3, 2, 1, 0] as const;
const CAST_METHODS: Array<[CastMethod, string]> = [
  ["CARDS", "16 cards"],
  ["DICE", "Dice marks"],
  ["NUMBERS", "4 numbers"],
  ["DIGITS", "16 numbers (odd/even)"],
  ["CIRCLES", "Circle zero counts"],
];
interface CalculatedInputs {
  figureIds: [number, number, number, number];
  questionHouse: number;
  questionType: AgamNirgam;
  method: MethodChoice;
  formulaHouses: number[] | null;
  topicNo: number | null;
  questionKey: string | null;
  scenarioIndex: number | null;
  questionLabel: string | null;
  shortTiming: boolean;
  gender: "FEMALE" | "MALE" | null;
}

/** Mirrors layout.tsx's DARK_MODE_INIT script -- the single source of truth for "what theme should this page be in right now", used to restore the real theme after exportPdf's print-only light-mode override, instead of trusting a value captured before the print dialog opened (which can go stale if the user toggles theme while the dialog is up). */
function resolveDarkPreference(): boolean {
  const stored = window.localStorage.getItem("ramal.theme");
  return stored ? stored === "dark" : window.matchMedia("(prefers-color-scheme: dark)").matches;
}

export default function NewPredictionPage() {
  const [figureIds, setFigureIds] = useState<[number, number, number, number]>([1, 2, 3, 4]);
  // Which of the four cards the person has actually cast: Calculate stays off until all four are.
  const [entered, setEntered] = useState([false, false, false, false]);
  const castDone = entered.every(Boolean);
  const markAllEntered = () => setEntered([true, true, true, true]);
  const [confirmNoQuestion, setConfirmNoQuestion] = useState(false);
  const [castMore, setCastMore] = useState(false);
  const [questionHouse, setQuestionHouse] = useState(1);
  const [questionType, setQuestionType] = useState<AgamNirgam>("AGAM");
  const [castMethod, setCastMethod] = useState<CastMethod>("CARDS");
  // The type the chosen question comes with, so a change by the person can be pointed out.
  const [suggestedType, setSuggestedType] = useState<AgamNirgam>("AGAM");
  const [method, setMethod] = useState<MethodChoice>("AUTO");
  const [formulaHouses, setFormulaHouses] = useState<number[] | null>(null);
  const [topicNo, setTopicNo] = useState<number | null>(null);
  const [questionKey, setQuestionKey] = useState<string | null>(null);
  const [scenarioIndex, setScenarioIndex] = useState<number | null>(null);
  const [pickedLabel, setPickedLabel] = useState<string | null>(null);
  const [shortTiming, setShortTiming] = useState(false);
  const [gender, setGender] = useState<"FEMALE" | "MALE" | null>(null);
  const [houseDetailOpen, setHouseDetailOpen] = useState(false);
  const [result, setResult] = useState<PredictionResult | null>(null);
  // The exact inputs runPrediction() was actually called with for the current
  // `result` -- snapshotted at Calculate time, separate from the live,
  // still-editable figureIds/questionHouse/etc. above. Everything that
  // displays or exports "the result" (Judgement Library, the working
  // breakdown, CSV/PDF export) must read from this snapshot, not the live
  // state, or it can silently show a result computed from different inputs
  // than whatever the form currently displays (e.g. a rule that rebuilds its own
  // chart from ctx.motherFigureIds -- if that's live state instead of this
  // snapshot, it can disagree with every other rule in the same report).
  const [calculatedInputs, setCalculatedInputs] = useState<CalculatedInputs | null>(null);
  const [traceOpen, setTraceOpen] = useState(false);
  const [runId, setRunId] = useState(0);
  const [judgementOpen, setJudgementOpen] = useState(false);
  const [workingOpen, setWorkingOpen] = useState(false);
  const reportRef = useRef<HTMLElement | null>(null);
  // One step at a time with Back / Next, unless "Show all steps" was chosen (remembered between visits).
  const [guided, setGuided] = useState(true);
  const [step, setStep] = useState(1);
  const [copied, setCopied] = useState<"" | "yes" | "no">("");
  useEffect(() => {
    try {
      setGuided(window.localStorage.getItem("ramal.guided.v1") !== "0");
    } catch {}
  }, []);
  function toggleGuided() {
    const next = !guided;
    setGuided(next);
    setStep(1);
    try {
      window.localStorage.setItem("ramal.guided.v1", next ? "1" : "0");
    } catch {}
  }
  const showStep = (n: number) => !guided || step === n;
  // In guided mode, moving to another step brings its top (the step chips) back into view; otherwise the page
  // stays scrolled where Next / Back was pressed and the start of the new step is off screen.
  const stepsTopRef = useRef<HTMLDivElement | null>(null);
  const stepSeenRef = useRef(false);
  useEffect(() => {
    if (!stepSeenRef.current) {
      stepSeenRef.current = true;
      return;
    }
    if (guided) stepsTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [step, guided]);
  // After Calculate, bring the answer into view (the report sits below the three steps).
  useEffect(() => {
    const report = reportRef.current;
    if (runId === 0 || !report) return;
    // The header stays on screen on wider displays: stop below it, or it covers the answer.
    const header = document.querySelector("header");
    const covered = header && getComputedStyle(header).position === "sticky" ? header.offsetHeight : 0;
    window.scrollTo({ top: report.getBoundingClientRect().top + window.scrollY - covered - 8, behavior: "smooth" });
  }, [runId]);
  // Bumped by "New question" so the cast entry boxes start empty again.
  const [castRound, setCastRound] = useState(0);
  function newQuestion() {
    chooseHouse(1);
    setTopicNo(null);
    setQuestionType("AGAM");
    setShortTiming(false);
    setGender(null);
    setFigureIds([1, 2, 3, 4]);
    setEntered([false, false, false, false]);
    setConfirmNoQuestion(false);
    setStep(1);
    setCastRound((n) => n + 1);
    setResult(null);
    setCalculatedInputs(null);
    setTraceOpen(false);
    setJudgementOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  const [history, setHistory] = useState<HistoryEntry[]>([]);
  const [pendingRun, setPendingRun] = useState(false);
  const pendingPrintRestoreRef = useRef<(() => void) | null>(null);
  const originalOpenStateRef = useRef<{ trace: boolean; judgement: boolean } | null>(null);

  useEffect(() => {
    setHistory(loadHistory());
    // Links from the house pages: ?q=house.no (a notes question), ?s=index (a scenario), ?cast=a,b,c,d (Cards 1-4).
    const params = new URLSearchParams(window.location.search);
    const cast = (params.get("cast") ?? "").split(",").map(Number);
    if (cast.length === 4 && cast.every((x) => Number.isInteger(x) && x >= 1 && x <= 16)) {
      setFigureIds(cast as [number, number, number, number]);
      markAllEntered();
    }
    const qk = params.get("q");
    const q = qk ? ALL_QUESTIONS.find((x) => `${x.house}.${x.no}` === qk) : undefined;
    if (q)
      applySetup({ label: q.topic, house: q.house, type: q.type, method: q.method, formulaHouses: null, topicNo: null, questionKey: `${q.house}.${q.no}`, scenarioIndex: null, source: `House ${q.house} question ${displayNo(q)}` });
    const tk = Number(params.get("t"));
    if (tk >= 1 && tk <= 31) {
      const ts = setupForTopic(tk);
      if (ts) applySetup(ts);
    }
    const si = params.get("s");
    if (si !== null && /^\d+$/.test(si)) {
      try {
        applySetup(scenarioSetupToQuestion(Number(si)));
      } catch {
        // unknown scenario index: ignore
      }
    }
    if (q || (tk >= 1 && tk <= 31) || si !== null) setStep(params.get("cast") ? 3 : 2);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // A saved reading was opened: its inputs are now in state, so run the calculation on this render.
  useEffect(() => {
    if (pendingRun) {
      setPendingRun(false);
      calculate();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pendingRun]);

  function openSaved(r: SavedReading) {
    setFigureIds(r.figureIds);
    markAllEntered();
    setQuestionHouse(r.questionHouse);
    setQuestionType(r.questionType);
    setSuggestedType(r.questionType);
    setMethod(r.method);
    setFormulaHouses(r.formulaHouses);
    setTopicNo(r.topicNo);
    setQuestionKey(r.questionKey);
    setScenarioIndex(r.scenarioIndex);
    setPickedLabel(r.questionLabel);
    setShortTiming(r.shortTiming);
    setGender(r.gender);
    setStep(3);
    setPendingRun(true);
  }

  useEffect(() => {
    return () => {
      if (pendingPrintRestoreRef.current) {
        window.removeEventListener("afterprint", pendingPrintRestoreRef.current);
      }
    };
  }, []);

  function setFigureAt(index: number, id: number) {
    setFigureIds((prev) => {
      const next = [...prev] as [number, number, number, number];
      next[index] = id;
      return next;
    });
    setEntered((prev) => prev.map((x, i) => x || i === index));
  }

  function applySetup(setup: QuestionSetup) {
    setQuestionHouse(setup.house);
    setQuestionType(setup.type);
    setSuggestedType(setup.type);
    setMethod(setup.method === "DIRECT" ? "DIRECT" : "AUTO");
    setFormulaHouses(setup.formulaHouses);
    setTopicNo(setup.topicNo);
    setQuestionKey(setup.questionKey);
    setScenarioIndex(setup.scenarioIndex);
    setPickedLabel(`${setup.label} (${setup.source})`);
  }
  /** Plain house choice (combobox, keyword suggestion): resets any picked question's method/formula. */
  function chooseHouse(h: number) {
    setQuestionHouse(h);
    setMethod("AUTO");
    setFormulaHouses(null);
    setQuestionKey(null);
    setScenarioIndex(null);
    setPickedLabel(null);
  }
  function drawRandom() {
    setFigureIds([randomFigureId(), randomFigureId(), randomFigureId(), randomFigureId()]);
    markAllEntered();
  }

  function clearAllHistory() {
    clearHistory();
    setHistory([]);
  }

  async function copySummary() {
    if (!result || !calculatedInputs) return;
    const text = buildShareText({
      result,
      figureIds: calculatedInputs.figureIds,
      house: calculatedInputs.questionHouse,
      type: calculatedInputs.questionType,
      questionLabel: calculatedInputs.questionLabel,
      shortTiming: calculatedInputs.shortTiming,
      strength: reportStrength,
    });
    try {
      await navigator.clipboard.writeText(text);
      setCopied("yes");
    } catch {
      setCopied("no");
    }
    setTimeout(() => setCopied(""), 2500);
  }
  function exportCsv() {
    if (!result || !calculatedInputs) return;
    const csv = buildPredictionCsv({
      createdAt: new Date().toISOString(),
      motherFigureIds: calculatedInputs.figureIds,
      questionHouse: calculatedInputs.questionHouse,
      questionType: calculatedInputs.questionType,
      shortTiming: calculatedInputs.shortTiming,
      gender: calculatedInputs.gender,
      result,
      method: calculatedInputs.method,
      topicNo: calculatedInputs.topicNo,
      questionLabel: calculatedInputs.questionLabel,
      questionKey: calculatedInputs.questionKey,
      scenarioIndex: calculatedInputs.scenarioIndex,
    });
    downloadTextFile(`ramal-prediction-${Date.now()}.csv`, "text/csv;charset=utf-8", csv);
  }

  function exportPdf() {
    // Single-flight: a rapid second click drops the first click's pending
    // restore rather than letting both fire and race each other -- but the
    // ORIGINAL trace/judgement open-state must only be captured once, on
    // whichever click is first in the sequence. A second click sees
    // traceOpen/judgementOpen already forced true by the first click, so
    // re-reading them here would capture "open" as the thing to restore to
    // instead of the real pre-export state.
    if (pendingPrintRestoreRef.current) {
      window.removeEventListener("afterprint", pendingPrintRestoreRef.current);
      pendingPrintRestoreRef.current = null;
    } else {
      originalOpenStateRef.current = { trace: traceOpen, judgement: judgementOpen };
    }
    const { trace: prevTrace, judgement: prevJudgement } = originalOpenStateRef.current!;

    if (document.documentElement.classList.contains("dark")) document.documentElement.classList.remove("dark");
    setTraceOpen(true);
    setJudgementOpen(true);

    function restore() {
      // Re-derive the theme fresh (not from a value captured before the
      // print dialog opened) -- it can go stale if the user toggles theme,
      // or navigates away and back, while the dialog is up.
      document.documentElement.classList.toggle("dark", resolveDarkPreference());
      setTraceOpen(prevTrace);
      setJudgementOpen(prevJudgement);
      window.removeEventListener("afterprint", restore);
      pendingPrintRestoreRef.current = null;
      originalOpenStateRef.current = null;
    }
    // afterprint (not print()'s return, which some browsers don't block on) is
    // the reliable signal that the print dialog has closed either way.
    window.addEventListener("afterprint", restore);
    pendingPrintRestoreRef.current = restore;

    // Wait two paint cycles for the forced setTraceOpen/setJudgementOpen
    // above to actually reach the DOM before printing, rather than guessing
    // a fixed delay (a slow device or a much larger Judgement Library could
    // still be mid-render at a fixed 100ms).
    requestAnimationFrame(() => requestAnimationFrame(() => window.print()));
  }

  function calculate(opts: { inqilab?: boolean } = {}) {
    const r = runPrediction({
      draw: { figureIds },
      questionHouse,
      questionType,
      shortTiming,
      method,
      formulaHouses: formulaHouses ?? undefined,
      inqilab: opts.inqilab,
    });
    setResult(r);
    setRunId((n) => n + 1);
    window.localStorage.setItem(LAST_CAST_KEY, r.motherFigureIds.join(","));
    setCalculatedInputs({ figureIds: r.motherFigureIds, questionHouse, questionType, method, formulaHouses, topicNo, questionKey, scenarioIndex, questionLabel: pickedLabel, shortTiming, gender });
    setTraceOpen(false);
    setWorkingOpen(Boolean(opts.inqilab));
    setHistory(
      saveHistoryEntry({
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
        createdAt: new Date().toISOString(),
        motherFigureIds: r.motherFigureIds,
        questionHouse,
        questionType,
        shortTiming,
        status: r.status,
        sthanBali: r.sthanBali,
        timingSummary: r.timing && !r.timing.unavailable
          ? `${r.timing.totalYears}y ${r.timing.totalMonths}m ${r.timing.totalDays}d`
          : null,
        method,
        formulaHouses: r.formulaHouses,
        topicNo,
        questionLabel: pickedLabel,
        questionKey,
        scenarioIndex,
        inqilabApplied: r.inqilabApplied,
        witnessGrade: r.witnessGrade ?? null,
        gender: gender ?? undefined,
      })
    );
  }

  // A question taken from the book is answered by the book's rule alone: the general Yes/No is not shown beside it.
  const pickedRule = bookRule(calculatedInputs?.questionKey);
  const bookAnswer =
    pickedRule && result?.chart && result.status !== "CANT_PREDICT_TODAY" && result.status !== "CALCULATION_ERROR"
      ? readRule(pickedRule, result.chart, { gender: calculatedInputs!.gender ?? undefined }).lines[0]?.text ?? "See the reading"
      : null;

  const strengthCounts =
    result && calculatedInputs && result.chart && result.resultFigure && result.status !== "CANT_PREDICT_TODAY" && result.status !== "CALCULATION_ERROR"
      ? strengthReport(result.chart, calculatedInputs.questionHouse, result.resultFigure)
      : null;
  const reportStrength =
    result && strengthCounts ? readingStrength(result, { supports: strengthCounts.supports, weakens: strengthCounts.weakens, total: strengthCounts.factors.length }) : null;
  const remediesFirst = !!result && !!result.resultFigure && (result.status === "NO" || resultIsInauspicious(result.resultFigure));
  const remedyBlock =
    result && result.chart && result.resultFigure && result.status !== "CANT_PREDICT_TODAY" && result.status !== "CALCULATION_ERROR" && calculatedInputs ? (
      <RemedyHints house={calculatedInputs.questionHouse} houseFigure={result.chart[calculatedInputs.questionHouse]} result={result.resultFigure} />
    ) : null;

  return (
    <div className="space-y-8">
      <div className="space-y-8">
      <div ref={stepsTopRef} className="scroll-mt-4 print:hidden">
        <h1 className="font-display text-3xl font-semibold tracking-tight">Ask a Question</h1>
        <p className="mt-1 text-sm text-black/60 dark:text-white/60">
          Three simple steps: pick your question, draw four figures while thinking of it, then press Calculate. Each step explains what to do.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <ol className="flex flex-wrap gap-2 text-xs font-semibold">
            {["Pick your question", "Draw your four figures", "Get the answer"].map((t, i) => (
              <li key={t}>
                <button
                  type="button"
                  disabled={!guided}
                  onClick={() => setStep(i + 1)}
                  aria-current={guided && step === i + 1 ? "step" : undefined}
                  className={`flex items-center gap-2 rounded-full py-1 pl-1 pr-3 shadow-sm ring-1 ring-black/5 disabled:cursor-default dark:ring-white/10 ${
                    guided && step === i + 1 ? "bg-indigo-600 text-white" : "bg-white/80 dark:bg-white/5"
                  }`}
                >
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 text-white">{i + 1}</span>
                  {t}
                </button>
              </li>
            ))}
          </ol>
          <button type="button" onClick={toggleGuided} aria-pressed={guided} className="btn-secondary text-xs" data-testid="guided-toggle">
            {guided ? "Show all steps" : "One step at a time"}
          </button>
        </div>
      </div>

      <section className={`card space-y-4 print:hidden ${showStep(1) ? "" : "hidden"}`}>
        <div className="step-header">
          <span className="step-badge">1</span>
          <div>
            <h2 className="section-title">Your question</h2>
            <p className="text-xs text-black/55 dark:text-white/55">Search in your own words, or browse by area of life. The app fills in the rest.</p>
          </div>
        </div>
        {pickedLabel ? (
          <SelectedQuestion
            label={pickedLabel}
            questionKey={questionKey}
            scenarioIndex={scenarioIndex}
            house={questionHouse}
            formulaHouses={formulaHouses}
            onClear={() => chooseHouse(questionHouse)}
          />
        ) : (
          <p className="rounded-xl bg-indigo-50/70 px-4 py-3 text-sm text-indigo-900 ring-1 ring-indigo-100 dark:bg-indigo-400/10 dark:text-indigo-100 dark:ring-indigo-400/20">
            No question chosen yet: the answer will use House {questionHouse} with the standard rule. Search or browse below to pick one.
          </p>
        )}
        {pickedLabel &&
          (bookRule(questionKey) ? (
            <p className="rounded-xl bg-violet-50/70 px-4 py-3 text-sm dark:bg-white/5" data-testid="type-not-used">
              Agam / Nirgam is not used for this question: it is answered by its own rule.
            </p>
          ) : (
            <div className="rounded-xl bg-violet-50/70 px-4 py-3 text-sm dark:bg-white/5" data-testid="type-choice">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-medium">This question is read as</span>
                <TypeButtons value={questionType} onChange={setQuestionType} />
              </div>
              <p className="mt-1 text-xs text-black/60 dark:text-white/60">
                <Term name="Agam">Agam</Term>: something coming to you, a line on top means Yes. <Term name="Nirgam">Nirgam</Term>: something leaving you, a dot on top means Yes.
                {questionType !== suggestedType && ` You changed this; the question's own setting is ${suggestedType === "AGAM" ? "Agam" : "Nirgam"}.`}
              </p>
            </div>
          ))}
        {bookRule(questionKey)?.custom === "SECOND_MARRIAGE" && (
          <GenderChoice label="Who is asking? This question is read differently for a woman and a man." value={gender} onChange={setGender} />
        )}
        <p className="rounded-xl bg-black/[0.03] px-4 py-2 text-xs text-black/70 dark:bg-white/5 dark:text-white/70" data-testid="house-oneliner">
          {houseOneLiner(questionHouse)}
        </p>
        <QuestionPicker onPick={applySetup} history={history} compact={Boolean(pickedLabel)} />
        <div className="rounded-2xl bg-black/[0.02] p-4 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10">
          <details className="group">
          <summary className="cursor-pointer text-sm font-semibold text-indigo-700 dark:text-indigo-300">Advanced settings (optional)</summary>
          <p className="mb-3 mt-1 text-xs text-black/50 dark:text-white/50">
            These are filled in automatically from the question you pick. Most people never need to change them.
          </p>
        <div className="flex flex-wrap gap-4">
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">House</label>
            <div className="mt-1">
              <HouseCombobox value={questionHouse} onChange={chooseHouse} />
            </div>
            <button
              type="button"
              onClick={() => setHouseDetailOpen((v) => !v)}
              className="mt-1 inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-100 transition hover:bg-indigo-100 dark:bg-indigo-400/10 dark:text-indigo-200 dark:ring-indigo-400/20"
            >
              {houseDetailOpen ? "Hide house detail" : "Show house detail"}
            </button>{" "}
            <Link href={`/houses/${questionHouse}`} className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-100 transition hover:bg-indigo-100 dark:bg-indigo-400/10 dark:text-indigo-200 dark:ring-indigo-400/20">
              Open the House {questionHouse} page
            </Link>
            {houseDetailOpen &&
              (isWitnessHouse(questionHouse) ? (
                <WitnessHousePanel houseId={questionHouse} />
              ) : (
                <HouseDetailPanel houseId={questionHouse} />
              ))}
          </div>
          {!formulaHouses && questionHouse !== 5 && (
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">Method</label>
              <div className="mt-1 flex gap-2">
                {(
                  (isWitnessHouse(questionHouse)
                    ? [
                        ["AUTO", "Standard (Direct)"],
                        ["ADD_H1", "+ House 1"],
                      ]
                    : [
                        ["AUTO", "Standard (+ House 1)"],
                        ["DIRECT", "Direct (no +1)"],
                      ]) as Array<[MethodChoice, string]>
                )
                  .map(([m, label]) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => setMethod(m)}
                      className={`rounded-lg border px-3 py-1.5 text-sm ${
                        method === m
                          ? "border-indigo-600 bg-indigo-600 text-white shadow-sm dark:border-indigo-400 dark:bg-indigo-500 dark:text-white"
                          : "border-black/15 bg-white hover:border-indigo-300 hover:bg-indigo-50 dark:border-white/15 dark:bg-white/5 dark:hover:bg-white/10"
                      }`}
                    >
                      {label}
                    </button>
                  ))}
              </div>
              <p className="mt-1 max-w-xs text-xs text-black/40 dark:text-white/40">
                Houses 3, 4, 6, 7, 8 and 12 have optional Direct techniques in the notes.
              </p>
            </div>
          )}
          {!pickedLabel && (
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">Type</label>
            <div className="mt-1">
              <TypeButtons value={questionType} onChange={setQuestionType} />
            </div>
            <p className="mt-1 max-w-xs text-xs text-black/45 dark:text-white/45">
              Is it something coming to you (<Term name="Agam">Agam</Term>) or leaving you (<Term name="Nirgam">Nirgam</Term>)?
            </p>
          </div>
          )}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">
              Quick timing (within one day)
            </label>
            <button
              type="button"
              onClick={() => setShortTiming((v) => !v)}
              className={`mt-1 rounded-lg border px-3 py-1.5 text-sm ${
                shortTiming
                  ? "border-indigo-600 bg-indigo-600 text-white shadow-sm dark:border-indigo-400 dark:bg-indigo-500 dark:text-white"
                  : "border-black/15 bg-white hover:border-indigo-300 hover:bg-indigo-50 dark:border-white/15 dark:bg-white/5 dark:hover:bg-white/10"
              }`}
            >
              {shortTiming ? "Yes" : "No"}
            </button>
          </div>
        </div>
          <div className="mt-4">
            <ChainCalculator
              onUse={(h, desc) => {
                setQuestionHouse(h);
                setMethod("ADD_H1");
                setSuggestedType(questionType);
                setFormulaHouses(null);
                setTopicNo(null);
                setQuestionKey(null);
                setScenarioIndex(null);
                setPickedLabel(desc);
              }}
            />
          </div>
        </details>
        </div>
      </section>

      <section className={`card space-y-4 print:hidden ${showStep(2) ? "" : "hidden"}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="step-header">
            <span className="step-badge">2</span>
            <div>
              <h2 className="section-title">Your four starting figures</h2>
              <p className="text-xs text-black/55 dark:text-white/55">Keep your question in mind, then draw the four <Term name="Mother Figures">Mother Figures</Term> by any method below, or press Draw random.</p>
            </div>
          </div>
          <button type="button" onClick={drawRandom} className="btn-secondary">
            Draw random
          </button>
        </div>
        <div>
          <div className="mb-3 space-y-2">
            <CastingDayMessage />
            <BeforeCasting />
          </div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">1. Casting method</label>
          <div className="mt-1 flex flex-wrap gap-2">
            {CAST_METHODS.map(([m, label]) => (
              <button
                key={m}
                type="button"
                onClick={() => setCastMethod(m)}
                aria-pressed={castMethod === m}
                className={`rounded-lg border px-3 py-1.5 text-sm ${
                  castMethod === m
                    ? "border-indigo-600 bg-indigo-600 text-white shadow-sm dark:border-indigo-400 dark:bg-indigo-500 dark:text-white"
                    : "border-black/15 bg-white hover:border-indigo-300 hover:bg-indigo-50 dark:border-white/15 dark:bg-white/5 dark:hover:bg-white/10"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">2. Enter the cast</label>
          <div className="mt-1">
            {castMethod === "CARDS" && (
              <div className="grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:grid-cols-4">
                {RIGHT_TO_LEFT.map((i) => ({ id: figureIds[i], i })).map(({ id, i }) => (
                  <div key={i} className="rounded-lg border border-black/10 p-3 dark:border-white/10">
                    <label className="block text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">
                      Card {i + 1} (House {i + 1})
                    </label>
                    <select
                      aria-label={`Card ${i + 1}`}
                      value={entered[i] ? id : ""}
                      onChange={(e) => setFigureAt(i, Number(e.target.value))}
                      className="mt-1 w-full rounded-lg border border-black/15 bg-transparent px-2 py-1 text-sm dark:border-white/15"
                    >
                      <option value="" disabled>
                        Choose...
                      </option>
                      {FIGURES.map((f) => (
                        <option key={f.id} value={f.id}>
                          {f.id} -- {f.sourceName}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>
            )}
            {castMethod === "DICE" && (
              <DiceEntry key={castRound} ids={figureIds} onChange={setFigureIds} entered={entered} onEntered={(t) => setEntered((prev) => prev.map((x, i) => x || i === t))} />
            )}
            {(castMethod === "NUMBERS" || castMethod === "DIGITS" || castMethod === "CIRCLES") && (
              <CastInputs
                key={castRound}
                mode={castMethod}
                onUse={(ids) => {
                  setFigureIds(ids);
                  markAllEntered();
                }}
              />
            )}
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">3. Shakals cast</label>
          <div className="mt-1 grid grid-cols-1 gap-3 min-[420px]:grid-cols-2 sm:grid-cols-4">
            {RIGHT_TO_LEFT.map((i) => ({ id: figureIds[i], i })).map(({ id, i }) => (
              <div key={i} className="rounded-lg border border-black/10 p-3 text-center dark:border-white/10">
                <div className="text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">
                  Card {i + 1} (House {i + 1})
                </div>
                {entered[i] ? (
                  <>
                  <div className="mt-1 flex justify-center text-[#4f46e5] dark:text-[#a5b4fc]">
                    <FigureGlyph pattern={figureById(id).pattern} />
                  </div>
                  <div className="mt-1 text-sm font-medium">
                    #{id} {figureById(id).sourceName}
                  </div>
                    {castMore && (
                      <>
                      <p className="mt-1 text-left text-xs font-medium leading-snug text-indigo-800/80 dark:text-indigo-200/80" data-testid="figure-oneliner">
                        {figureOneLiner(id)}
                      </p>
                      <p className="mt-1 text-left text-xs leading-snug text-black/50 dark:text-white/50">
                        {explainCastCard(castMethod, id)}
                      </p>
                      </>
                    )}
                  </>
                ) : (
                  <p className="mt-3 text-sm text-black/45 dark:text-white/45">Not cast yet</p>
                )}
              </div>
            ))}
          </div>
        </div>
        <button type="button" onClick={() => setCastMore((v) => !v)} aria-expanded={castMore} className="text-xs font-semibold text-indigo-600 underline dark:text-indigo-300" data-testid="cast-more">
          {castMore ? "Less" : "More about these figures"}
        </button>
        {castMore && (
          <p className="text-xs text-black/45 dark:text-white/45">
            Read right to left: Card 1 (House 1) is at the right, as in the notes. Repetition is allowed -- the same figure
            may be drawn more than once. "Draw random" replaces the four figures at once.
          </p>
        )}
      </section>

      {guided && step === 3 && (
        <section className="card space-y-2 print:hidden" data-testid="step-review">
          <div className="step-header">
            <span className="step-badge">3</span>
            <h2 className="section-title">Get the answer</h2>
          </div>
          <p className="text-sm">Question: {pickedLabel ?? `none picked (House ${questionHouse})`}</p>
          <p className="text-sm">
            Cast:{" "}
            {castDone ? RIGHT_TO_LEFT.map((i) => `Card ${i + 1} ${figureById(figureIds[i]).sourceName}`).join(", ") : "not complete. Go back to draw your four figures."}
          </p>
          <p className="text-xs text-black/55 dark:text-white/55">Press Calculate below.</p>
        </section>
      )}

      <div className="sticky bottom-2 z-20 space-y-2 rounded-2xl border border-indigo-200 bg-white p-3 shadow-xl print:hidden dark:border-indigo-400/30 dark:bg-[#17172a]" data-testid="action-bar">
        {confirmNoQuestion && !pickedLabel && castDone && (
          <div role="alert" className="flex flex-wrap items-center justify-between gap-3 rounded-xl bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-400/10 dark:text-amber-200">
            <span>You have not picked a question. Answer for House {questionHouse} anyway?</span>
            <span className="flex gap-2">
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setConfirmNoQuestion(false);
                  setStep(1);
                  stepsTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                }}
              >
                Pick a question
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => {
                  setConfirmNoQuestion(false);
                  calculate();
                }}
              >
                Answer for House {questionHouse}
              </button>
            </span>
          </div>
        )}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="min-w-0 flex-1 basis-48">
            <p className="line-clamp-2 text-sm font-semibold">{pickedLabel ?? <span data-testid="no-question-hint">No question picked (House {questionHouse})</span>}</p>
            <p className="text-xs text-black/55 dark:text-white/55">
              {castDone ? "Four figures cast" : <span data-testid="no-cast-hint">Cast your four figures ({entered.filter(Boolean).length} of 4 done)</span>}
              {guided && ` -- step ${step} of 3`}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2" data-testid={guided ? "guided-nav" : undefined}>
            {guided && step > 1 && (
              <button type="button" onClick={() => setStep(step - 1)} className="btn-secondary">
                Back
              </button>
            )}
            {guided && (step === 1 || (step === 2 && !castDone)) && (
              <button type="button" onClick={() => setStep(step + 1)} className="btn-primary px-6">
                Next
              </button>
            )}
            {(!guided || step === 3 || (step === 2 && castDone)) && (
              <button type="button" disabled={!castDone} onClick={() => (pickedLabel ? calculate() : setConfirmNoQuestion(true))} className="btn-primary px-8 text-base disabled:cursor-not-allowed disabled:opacity-40">
                Calculate
              </button>
            )}
          </div>
        </div>
      </div>
      </div>

      {result && pickedRule && (
        <section ref={reportRef} id="report" className="card scroll-mt-24">
          <BookReport
            key={runId}
            rule={pickedRule}
            result={result}
            figureIds={calculatedInputs!.figureIds}
            gender={calculatedInputs!.gender}
            onInqilab={() => calculate({ inqilab: true })}
            onPrint={exportPdf}
            onAskAnother={newQuestion}
          />
        </section>
      )}

      {result && !pickedRule && (
        <section ref={reportRef} id="report" className="card scroll-mt-24 space-y-6">
          <div className="hidden print:block">
            <h2 className="font-display text-lg font-semibold">Ramal Prediction Report</h2>
            <p className="text-xs text-black/60">
              Generated {new Date().toLocaleString()} -- Mother Figures{" "}
              {calculatedInputs!.figureIds.map((id) => `${id} ${figureById(id).sourceName}`).join(", ")} -- House{" "}
              {calculatedInputs!.questionHouse}
              {result.formulaHouses.length > 0 ? ` (${result.formulaHouses.map((h) => `H${h}`).join(" + ")})` : ""} --{" "}
              {calculatedInputs!.questionType === "AGAM" ? "Agam" : "Nirgam"} -- Short Timing:{" "}
              {calculatedInputs!.shortTiming ? "Yes" : "No"} -- Gender:{" "}
              {calculatedInputs!.gender === null ? "Not given" : calculatedInputs!.gender === "FEMALE" ? "Female" : "Male"}
            </p>
            {(() => {
              const ps = plainSummary(result, calculatedInputs!.questionHouse, calculatedInputs!.questionType);
              return (
                <div className="mt-3 rounded border border-black/30 p-3" data-testid="print-summary">
                  {calculatedInputs!.questionLabel && <p className="text-xs">Question: {calculatedInputs!.questionLabel}</p>}
                  <p className="text-base font-bold">{ps.headline}</p>
                  <ul className="list-disc pl-5 text-xs">
                    {ps.lines.map((l, i) => (
                      <li key={i}>{l}</li>
                    ))}
                  </ul>
                  <p className="mt-1 text-xs text-black/60">The full chart and working follow.</p>
                </div>
              );
            })()}
          </div>

          {result.status !== "CANT_PREDICT_TODAY" && result.status !== "CALCULATION_ERROR" && (
            <div id="rep-answer" className={`flex scroll-mt-24 items-center gap-4 rounded-2xl px-5 py-4 text-white shadow-lg print:hidden ${outcomeTone(result)}`} data-testid="answer-at-a-glance">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">Your answer</p>
                <p className="text-2xl font-bold leading-tight">{plainSummary(result, calculatedInputs!.questionHouse, calculatedInputs!.questionType).headline.replace("In plain words: ", "").replace(/\.$/, "")}</p>
                {result.status === "YES" && result.timing && !shortTiming && !result.timing.unavailable && !result.timing.noPlaceMatch && (
                  <p className="mt-1 text-base font-semibold text-white" data-testid="glance-timing">
                    Expected in {plainTiming({ years: result.timing.totalYears, months: result.timing.totalMonths, days: result.timing.totalDays })} ({approxDate({ years: result.timing.totalYears, months: result.timing.totalMonths, days: result.timing.totalDays })})
                  </p>
                )}
                {result.status === "YES" && shortTiming && result.quickDuration?.unitLabel && (
                  <p className="mt-1 text-base font-semibold text-white" data-testid="glance-timing">
                    Expected within about {result.quickDuration.count} {result.quickDuration.unitLabel}
                  </p>
                )}
                {reportStrength && (
                  <p className="mt-1 text-sm font-semibold text-white" data-testid="glance-strength">
                    How firm: {reportStrength.label} <span className="font-normal text-white/85">&middot; {reportStrength.detail}</span>
                  </p>
                )}
                <p className="text-sm text-white/85"><a href="#saved-readings" className="font-semibold underline">Save this reading</a></p>
              </div>
            </div>
          )}

          {(!result.resultFigure || result.sthanBali) && (
            <div className="flex flex-wrap items-center gap-3">
              {!result.resultFigure && (
                <span className={`rounded-lg border px-3 py-1 font-mono text-sm uppercase ${STATUS_STYLE[result.status]}`}>
                  {STATUS_LABEL[result.status]}
                </span>
              )}
              {result.sthanBali && (
                <span className="rounded-lg border border-[#d97706]/40 bg-[#d97706]/10 px-3 py-1 text-xs uppercase tracking-wide text-[#d97706]">
                  <Term name="Sthan Bali">Sthan Bali</Term>
                </span>
              )}
            </div>
          )}

          <BanNotice key={runId} result={result} onInqilab={() => calculate({ inqilab: true })} />
          {result.resultFigure && (
            <div className="rounded-xl p-4 ring-1 ring-black/10 dark:ring-white/10" data-testid="calculation">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">How the answer was calculated</h3>
              <p className="mt-1 text-sm font-semibold" data-testid="reading-type">
                Read as {calculatedInputs!.questionType === "AGAM" ? "Agam (incoming)" : "Nirgam (outgoing)"}
              </p>
              <p className="mt-1 font-mono text-base font-semibold" data-testid="reading-sum">
                {result.formulaHouses.join(" + ")} = {shakalName(result.resultFigure)}
              </p>
              <div className="mt-1 flex flex-wrap items-center gap-2 text-sm">
                {result.formulaHouses.map((h, i) => (
                  <span key={`${h}-${i}`} className="flex items-center gap-1.5">
                    {i > 0 && <span className="text-black/40 dark:text-white/40">+</span>}
                    <span className="flex items-center gap-1.5 rounded-lg border border-black/10 px-2 py-1 dark:border-white/10">
                      <FigureGlyph pattern={result.chart![h]} className="text-[#4f46e5] dark:text-[#a5b4fc]" />
                      House {h}: {shakalName(result.chart![h])}
                    </span>
                  </span>
                ))}
                <span className="text-black/40 dark:text-white/40">=</span>
                <span className="flex items-center gap-1.5 rounded-lg border border-[#4f46e5]/30 bg-[#4f46e5]/5 px-2 py-1 dark:border-[#a5b4fc]/30 dark:bg-[#a5b4fc]/10">
                  <FigureGlyph pattern={result.resultFigure} className="text-[#4f46e5] dark:text-[#a5b4fc]" />
                  Result: {shakalName(result.resultFigure)}
                </span>
              </div>
              {result.formulaHouses.length === 1 && (
                <p className="mt-1 text-xs italic text-black/45 dark:text-white/45">
                  {result.formulaHouses[0] === 5
                    ? "House 5 is never added to House 1 -- the house's own figure is the result."
                    : "Read directly -- no House 1 added; the house's own figure is the result."}
                </p>
              )}
              {result.inqilabApplied && (
                <p className="mt-1 text-xs italic text-black/45 dark:text-white/45">
                  Read from the new 16 Shakals after Inqilab; the old 16 stay on screen for reference (new H1 = H13 + H1, H2 = H14 + H4, H3 = H15 + H7, H4 = H16 + H10).
                </p>
              )}
              <div className="mt-1 flex items-center gap-3">
                <span className="font-mono text-sm">{result.resultFigure.join(" ")}</span>
              </div>
            </div>
          )}
          <FollowUps key={`follow-${runId}`} first={result} questionKey={calculatedInputs!.questionKey} gender={calculatedInputs!.gender} />
          {result.inqilabApplied ? (
            <div id="rep-chart" className="scroll-mt-24">
              <InqilabCharts result={result} />
              <ChartExplanation chart={result.chart!} motherIds={result.motherFigureIds} inqilab />
            </div>
          ) : (
            result.chart && (
              <div id="rep-chart" className="scroll-mt-24">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">
                  16-place Prashna Kundali
                </h3>
                <div className="mt-2">
                  <PrashnaKundaliChart chart={result.chart} />
                </div>
                <ChartExplanation chart={result.chart} motherIds={result.motherFigureIds} />
              </div>
            )
          )}

          {result.timing && !shortTiming && result.status === "YES" && (
            <div id="rep-timing" className="scroll-mt-24">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">
                How long it may take
              </h3>
              {result.timing.unavailable ? (
                <p className="mt-1 text-sm text-black/60 dark:text-white/60">No time estimate is available for this figure.</p>
              ) : result.timing.noPlaceMatch ? (
                <>
                  <p className="mt-1 text-sm text-amber-700 dark:text-amber-400">
                    No exact time can be read from this chart, so a rough estimate is given instead.
                  </p>
                  {result.quickDuration && result.quickDuration.unitLabel && (
                    <p className="mt-1 font-mono text-sm">
                      Rough estimate: {result.quickDuration.count} {result.quickDuration.unitLabel}
                    </p>
                  )}
                </>
              ) : (
                <>
                  {(() => {
                    const tt = { years: result.timing.totalYears, months: result.timing.totalMonths, days: result.timing.totalDays };
                    const words = plainTiming(tt);
                    return (
                      <>
                        <p className="mt-1 text-base font-semibold" data-testid="timing-plain">
                          {words[0].toUpperCase() + words.slice(1)}{" "}
                          <span className="text-sm font-normal text-black/60 dark:text-white/60">({approxDate(tt)}, counted from today)</span>
                        </p>
                        <p className="font-mono text-xs text-black/50 dark:text-white/50">
                          {tt.years}y {tt.months}m {tt.days}d
                        </p>
                      </>
                    );
                  })()}
                  <p className="mt-1 text-xs text-black/50 dark:text-white/50">
                    Read from the timing table (figure {result.timing.sthirHouseId}), found in place
                    {result.timing.matches.length === 1 ? "" : "s"}{" "}
                    {result.timing.matches.map((m) => m.place).join(", ")}.
                  </p>
                </>
              )}
              <VijadahLine chart={result.chart!} result={result.resultFigure!} />
              <Explain
                lines={[
                  ...explainTiming(result.timing, result.resultFigure!),
                  ...(result.timing.noPlaceMatch && result.quickDuration
                    ? explainQuickDuration(result.quickDuration, result.resultFigure!)
                    : []),
                ]}
                label="How was the timing worked out?"
              />
            </div>
          )}

          {result.quickDuration && shortTiming && result.status === "YES" && (
            <div id="rep-timing" className="scroll-mt-24">
              <h3 className="text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">
                How soon (within a day)
              </h3>
              {result.quickDuration.sthirHouseId === null ? (
                <p className="mt-1 text-sm text-black/60 dark:text-white/60">No time estimate is available for this figure.</p>
              ) : (
                <p className="mt-1 font-mono text-sm">
                  {result.quickDuration.count} {result.quickDuration.unitLabel}
                </p>
              )}
              <Explain
                lines={explainQuickDuration(result.quickDuration, result.resultFigure!)}
                label="How was the duration worked out?"
              />
            </div>
          )}

          {remedyBlock && <div data-testid={remediesFirst ? "remedies-first" : undefined}>{remedyBlock}</div>}
          {result.chart && calculatedInputs!.scenarioIndex !== null && result.status !== "CANT_PREDICT_TODAY" && result.status !== "CALCULATION_ERROR" && (
            <ScenarioPanel index={calculatedInputs!.scenarioIndex} chart={result.chart} type={calculatedInputs!.questionType} />
          )}
          {result.chart && calculatedInputs!.questionKey && result.status !== "CANT_PREDICT_TODAY" && result.status !== "CALCULATION_ERROR" && (
            <GuidedProcedurePanel questionKey={calculatedInputs!.questionKey} chart={result.chart} />
          )}
          {calculatedInputs!.topicNo !== null && result.chart && result.status !== "CANT_PREDICT_TODAY" && result.status !== "CALCULATION_ERROR" && (
            <PrastarPanel chart={result.chart} highlightTopic={calculatedInputs!.topicNo} />
          )}
          <div className="flex flex-wrap gap-2 print:hidden">
            <Link href={`/houses/${calculatedInputs!.questionHouse}?cast=${calculatedInputs!.figureIds.join(",")}`} className="btn-secondary">
              House {calculatedInputs!.questionHouse} page with this chart
            </Link>
            <button type="button" onClick={exportCsv} className="btn-secondary">
              Download CSV
            </button>
            <button type="button" onClick={exportPdf} className="btn-secondary">
              Export PDF
            </button>
            <button type="button" onClick={copySummary} className="btn-secondary" data-testid="copy-summary">
              {copied === "yes" ? "Copied" : copied === "no" ? "Copy failed" : "Copy summary"}
            </button>
          </div>

          <button type="button" onClick={() => setWorkingOpen((v) => !v)} aria-expanded={workingOpen} className="btn-secondary w-full print:hidden" data-testid="working-toggle">
            {workingOpen ? "Hide how this was worked out" : "Show more working (strength, step by step, extra checks)"}
          </button>
          <div className={`space-y-6 ${workingOpen ? "" : "hidden print:block"}`} data-testid="working">
          {result.resultFigure && (
            <div>
              <div
                data-testid="outcome-banner"
                className={`mt-3 flex items-center gap-4 rounded-2xl px-5 py-4 text-white shadow-lg ${outcomeTone(result)}`}
              >
                <span className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-white/20 text-2xl font-bold">
                  {result.witnessGrade ? (result.witnessGrade === "ROCK_SOLID" ? "\u2713" : "~") : result.status === "YES" ? "\u2713" : "\u2715"}
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-white/80">
                    {result.witnessGrade ? "Supporting house" : "Answer"}
                  </p>
                  <p className="text-2xl font-bold leading-tight">
                    {result.witnessGrade
                      ? `Witness grade: ${WITNESS_GRADE_LABEL[result.witnessGrade]}`
                      : `Answer: ${STATUS_LABEL[result.status]}`}
                  </p>
                  {result.sthanBali && <p className="text-sm text-white/85">Sthan Bali: the house&apos;s own figure, a strong Yes.</p>}
                </div>
              </div>
              {(() => {
                const ps = plainSummary(result, calculatedInputs!.questionHouse, calculatedInputs!.questionType);
                return (
                  <div className="mt-3 rounded-xl bg-indigo-50/80 p-4 ring-1 ring-indigo-100 dark:bg-indigo-400/10 dark:ring-indigo-400/20" data-testid="plain-summary">
                    <p className="text-base font-semibold">{ps.headline}</p>
                    <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm text-black/70 dark:text-white/70">
                      {ps.lines.map((l, i) => (
                        <li key={i}>{l}</li>
                      ))}
                    </ul>
                  </div>
                );
              })()}
              <Explain
                lines={explainResult(result, calculatedInputs!.questionHouse, calculatedInputs!.questionType)}
                label="Why this answer?"
              />
              {result.judgedBy === "WITNESS" && (
                <p className="mt-1 text-xs italic text-black/45 dark:text-white/45">
                  A witness house does not answer Yes/No; it grades the result of the houses it supports: auspicious =
                  rock-solid, inauspicious = shaky / average (notes 9.1). Ask the question in its topic house first.
                </p>
              )}
              {result.witnessGrade && result.witnessGrade !== "ROCK_SOLID" && (
                <p className="mt-1 text-xs italic text-black/45 dark:text-white/45">
                  Timing is shown only for a rock-solid grade.
                </p>
              )}
              {result.status === "NO" && !result.witnessGrade && (
                <p className="mt-1 text-xs italic text-black/45 dark:text-white/45">
                  Timing is not shown when the answer is No.
                </p>
              )}
            </div>
          )}

          {result.chart && result.resultFigure && result.status !== "CANT_PREDICT_TODAY" && result.status !== "CALCULATION_ERROR" && (
            <div id="rep-strength" className="scroll-mt-24">
              <StrengthPanel chart={result.chart} house={calculatedInputs!.questionHouse} result={result.resultFigure} />
            </div>
          )}
          {calculatedInputs!.topicNo === null && result.chart && result.status !== "CANT_PREDICT_TODAY" && result.status !== "CALCULATION_ERROR" && (
            <PrastarPanel chart={result.chart} highlightTopic={calculatedInputs!.topicNo} />
          )}
          <div id="rep-working" className="scroll-mt-24">
            <button
              type="button"
              onClick={() => setTraceOpen((v) => !v)}
              className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-100 transition hover:bg-indigo-100 dark:bg-indigo-400/10 dark:text-indigo-200 dark:ring-indigo-400/20 print:hidden"
            >
              {traceOpen ? "Hide the step-by-step working" : "Show the step-by-step working"}
            </button>
            {traceOpen && (
              <ol className="mt-3 space-y-2 border-l border-black/10 pl-4 dark:border-white/10">
                {result.trace.map((step, i) => (
                  <li key={i} className="text-sm">
                    <div className="font-medium">{step.label}</div>
                    <div className="whitespace-pre-line text-black/60 dark:text-white/60">{step.detail}</div>
                  </li>
                ))}
              </ol>
            )}
          </div>

          {result.chart && (
            <div id="rep-checks" className="scroll-mt-24">
              <button
                type="button"
                onClick={() => setJudgementOpen((v) => !v)}
                className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-100 transition hover:bg-indigo-100 dark:bg-indigo-400/10 dark:text-indigo-200 dark:ring-indigo-400/20 print:hidden"
              >
                {judgementOpen ? "Hide the extra checks" : "Show 41 extra checks"}
              </button>
              <p className="mt-1 text-xs text-black/45 dark:text-white/45 print:hidden">
                41 ready-made checks for common situations (loans, property, marriage, theft and more), worked out from your same four figures.
              </p>
              {judgementOpen && (
                <div className="mt-3 space-y-3">
                  <GenderChoice
                    label="Who is asking? Used only by the second-marriage check (no. 21); the woman's formula is used until you choose."
                    value={calculatedInputs!.gender}
                    onChange={(g) => {
                      setGender(g);
                      setCalculatedInputs((c) => c && { ...c, gender: g });
                    }}
                  />
                  <JudgementResults
                    chart={result.chart}
                    ctx={{ gender: calculatedInputs!.gender ?? undefined, motherFigureIds: calculatedInputs!.figureIds }}
                  />
                </div>
              )}
            </div>
          )}
          </div>
          <button type="button" onClick={newQuestion} className="btn-primary w-full print:hidden">
            New question
          </button>
        </section>
      )}

      <SavedReadings
        current={
          result && calculatedInputs && result.status !== "CALCULATION_ERROR"
            ? {
                figureIds: calculatedInputs.figureIds,
                questionHouse: calculatedInputs.questionHouse,
                questionType: calculatedInputs.questionType,
                method: calculatedInputs.method,
                formulaHouses: calculatedInputs.formulaHouses,
                topicNo: calculatedInputs.topicNo,
                questionKey: calculatedInputs.questionKey,
                scenarioIndex: calculatedInputs.scenarioIndex,
                questionLabel: calculatedInputs.questionLabel,
                shortTiming: calculatedInputs.shortTiming,
                gender: calculatedInputs.gender,
                answer: bookAnswer ?? (result.witnessGrade ? WITNESS_GRADE_LABEL[result.witnessGrade] : STATUS_LABEL[result.status]),
              }
            : null
        }
        onOpen={openSaved}
      />
      <div className="print:hidden">
        <HistorySummary entries={history} onClear={clearAllHistory} />
      </div>
    </div>
  );
}

function GenderChoice({ label, value, onChange }: { label: string; value: "FEMALE" | "MALE" | null; onChange: (g: "FEMALE" | "MALE") => void }) {
  return (
    <div className="flex flex-wrap items-center gap-2 rounded-xl bg-violet-50/70 px-4 py-3 text-sm dark:bg-white/5 print:hidden" data-testid="gender-choice">
      <span className="font-medium">{label}</span>
      {(["FEMALE", "MALE"] as const).map((g) => (
        <button
          key={g}
          type="button"
          aria-pressed={value === g}
          onClick={() => onChange(g)}
          className={`rounded-lg border px-3 py-1.5 text-sm ${value === g ? "border-indigo-600 bg-indigo-600 text-white" : "border-black/15 bg-white dark:border-white/15 dark:bg-white/5"}`}
        >
          {g === "FEMALE" ? "Woman" : "Man"}
        </button>
      ))}
    </div>
  );
}

function TypeButtons({ value, onChange }: { value: AgamNirgam; onChange: (t: AgamNirgam) => void }) {
  return (
    <span className="flex gap-2">
      {(["AGAM", "NIRGAM"] as AgamNirgam[]).map((t) => (
        <button
          key={t}
          type="button"
          aria-pressed={value === t}
          onClick={() => onChange(t)}
          className={`rounded-lg border px-3 py-1.5 text-sm ${value === t ? "border-indigo-600 bg-indigo-600 text-white shadow-sm" : "border-black/15 bg-white hover:border-indigo-300 dark:border-white/15 dark:bg-white/5"}`}
        >
          {t === "AGAM" ? "Agam (incoming)" : "Nirgam (outgoing)"}
        </button>
      ))}
    </span>
  );
}

/** Alternative timing from the Vijadah row time chart (notes 2.10): the result figure at each place it holds. */
function VijadahLine({ chart, result }: { chart: NonNullable<PredictionResult["chart"]>; result: FigurePattern }) {
  const v = vijadahTiming(chart, result);
  return (
    <div>
      <p className="mt-1 text-xs text-black/55 dark:text-white/55" data-testid="vijadah-timing">
        Vijadah row time chart (notes 2.10, Final book p. 277):{" "}
        {v.length ? v.map((x) => `${x.value} ${x.unit} (place ${x.place})`).join("; ") : "the result figure is in no place of this chart, so the chart gives no value."}
      </p>
      <Explain
        lines={["Find every place of the 16-place chart that holds the same figure as the result figure.", "Each place has a fixed value and unit in the Vijadah row time chart; the places found are listed above with their values."]}
        label="How was the Vijadah timing found?"
      />
    </div>
  );
}
