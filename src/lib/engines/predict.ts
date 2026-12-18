// Orchestrates the full deterministic pipeline: draw -> Kundali -> guards ->
// judgement -> timing -> trace. Mirrors master spec §16's required trace
// contents. Pure function: same input always produces the same output.
import { buildPrashnaKundali } from "@/lib/engines/kundali";
import { calculateQuestion } from "@/lib/engines/prediction";
import { computeTiming } from "@/lib/engines/timing";
import { computeQuickDuration } from "@/lib/engines/quick-duration";
import { inqilabMotherFigureIds, inqilabSteps } from "@/lib/engines/inqilab";
import { banReasons, banSentence } from "@/lib/engines/ban";
import { FIGURES } from "@/lib/data/figures";
import type { AgamNirgam, PredictionInput, PredictionResult, TraceStep } from "@/lib/types";

function figureLabel(id: number): string {
  const f = FIGURES.find((fig) => fig.id === id);
  return f ? `${f.sourceName} (#${id})` : `#${id}`;
}

export function runPrediction(input: PredictionInput): PredictionResult {
  const trace: TraceStep[] = [];
  const { draw, questionHouse, questionType } = input;
  let motherFigureIds = draw.figureIds;
  let inqilabApplied = false;
  let originalChart: PredictionResult["originalChart"] = null;
  let steps: PredictionResult["inqilabSteps"] = [];

  trace.push({
    label: "Four Mother Figures drawn",
    detail: draw.figureIds.map((id) => figureLabel(id)).join(", "),
    inputs: { figureIds: draw.figureIds },
  });

  let built = buildPrashnaKundali(motherFigureIds);
  if (input.inqilab) {
    // Notes section 2.4 rule 4: H1=H13+H1, H2=H14+H4, H3=H15+H7, H4=H16+H10, then expand the chart again.
    originalChart = built.chart;
    steps = inqilabSteps(built.chart);
    motherFigureIds = inqilabMotherFigureIds(built.chart);
    inqilabApplied = true;
    trace.push({
      label: "Inqilab re-cast",
      detail:
        "New Mother Figures: H1 = H13 + H1, H2 = H14 + H4, H3 = H15 + H7, H4 = H16 + H10 -> " +
        motherFigureIds.map((id) => figureLabel(id)).join(", ") +
        ". Places 5-16 are expanded again from these.",
      inputs: { figureIds: motherFigureIds },
    });
    built = buildPrashnaKundali(motherFigureIds);
  }
  const { chart, status: kundaliStatus } = built;

  trace.push({
    label: "Places 1-8 constructed",
    detail: "Places 1-4 = the four Mother Figures; Places 5-8 = the row-wise transpose across them.",
    output: { 1: chart[1], 2: chart[2], 3: chart[3], 4: chart[4], 5: chart[5], 6: chart[6], 7: chart[7], 8: chart[8] },
  });

  trace.push({
    label: "Places 9-16 constructed",
    detail: "9=1+2, 10=3+4, 11=5+6, 12=7+8, 13=9+10, 14=11+12, 15=13+14, 16=15+1 (four-symbol addition).",
    output: { 9: chart[9], 10: chart[10], 11: chart[11], 12: chart[12], 13: chart[13], 14: chart[14], 15: chart[15], 16: chart[16] },
  });

  trace.push({
    label: "Validation guards",
    detail:
      `Checked Place 15 (three/four-identical) and Place 1 (four-identical). Status: ${kundaliStatus}.` +
      (kundaliStatus === "CANT_PREDICT_TODAY"
        ? ` ${banReasons(chart).map(banSentence).join(" ")}` +
          (inqilabApplied
            ? " The ban repeats after Inqilab, so the reading is abandoned (notes 2.4)."
            : " No answer is given today (Final Ramal book p. 98).")
        : ""),
    output: { status: kundaliStatus },
  });

  if (kundaliStatus !== "OK") {
    return {
      status: kundaliStatus,
      formulaHouses: [],
      motherFigureIds,
      inqilabApplied,
      originalChart,
      inqilabSteps: steps,
      sthanBali: false,
      questionHouseFigure: null,
      house1Figure: null,
      resultFigure: null,
      timing: null,
      quickDuration: null,
      chart,
      trace,
    };
  }

  const housesToCheck = [questionHouse, ...(input.formulaHouses ?? [])];
  const badHouse = housesToCheck.find((h) => !Number.isInteger(h) || h < 1 || h > 16);
  if (badHouse !== undefined) {
    trace.push({
      label: "Question house validation failed",
      detail: `House ${badHouse} is outside the valid 1-16 range.`,
    });
    return {
      status: "CALCULATION_ERROR",
      formulaHouses: [],
      motherFigureIds,
      inqilabApplied,
      originalChart,
      inqilabSteps: steps,
      sthanBali: false,
      questionHouseFigure: null,
      house1Figure: null,
      resultFigure: null,
      timing: null,
      quickDuration: null,
      chart,
      trace,
    };
  }

  const judgement = calculateQuestion(questionHouse, questionType as AgamNirgam, chart, {
    method: input.method,
    formulaHouses: input.formulaHouses,
  });
  const formulaText = judgement.formulaHouses.map((h) => `H${h}`).join(" + ");
  trace.push({
    label: "Question formula",
    detail:
      input.formulaHouses && input.formulaHouses.length > 0
        ? `Scenario formula ${formulaText} (figures added tier by tier).`
        : judgement.formulaHouses.length === 1
          ? questionHouse === 5
            ? "Question house is 5 -- House 1 is NOT added (never +1); the house's own figure is the result."
            : `House ${questionHouse} is read directly (no +1); the house's own figure is the result.`
          : `Result = ${formulaText} (Target House + House 1, figures added tier by tier).`,
    output: { formulaHouses: judgement.formulaHouses, resultFigure: judgement.resultFigure },
  });

  trace.push({
    label: "Sthan Bali comparison",
    detail: judgement.sthanBali
      ? "Result matches the Sthir Kundali figure for this house -- Sthan Bali applies, answer is YES regardless of Agam/Nirgam."
      : "Result does not match the Sthir Kundali figure for this house -- no Sthan Bali override.",
    output: { sthanBali: judgement.sthanBali },
  });

  if (judgement.judgedBy === "WITNESS") {
    trace.push({
      label: "Witness grade",
      detail:
        `House ${questionHouse} is a witness (Sakshi) house read directly. A witness house does not answer Yes/No; it grades ` +
        `the result of the houses it supports (notes 9.1: "If auspicious, positive result is rock-solid; if inauspicious, ` +
        `shaky/average"). ` +
        (judgement.sthanBali
          ? "Its own Sthir figure sits there (Sthan Bali, strong in its own house): rock-solid."
          : judgement.witnessQuality === "SHUBH"
            ? "The figure is auspicious: rock-solid."
            : judgement.witnessQuality === "ASHUBH"
              ? "The figure is inauspicious: shaky / average."
              : "The figure is moderate (neither auspicious nor inauspicious): average, not rock-solid."),
      output: { witnessGrade: judgement.witnessGrade, witnessQuality: judgement.witnessQuality },
    });
  } else {
    trace.push({
      label: "Agam/Nirgam judgement",
      detail: judgement.sthanBali
        ? "Skipped -- already decided by Sthan Bali."
        : `Question type ${questionType}; result figure is Type ${judgement.resultType ?? "unknown"} ` +
          `(first symbol "${judgement.resultFigure[0]}"). ` +
          (questionType === judgement.resultType
            ? `${questionType === "AGAM" ? "Agam" : "Nirgam"} question, ${judgement.resultType.toLowerCase()}-type result -> YES.`
            : `${questionType === "AGAM" ? "Agam" : "Nirgam"} question, ${judgement.resultType?.toLowerCase() ?? "opposite"}-type ` +
              `result -> NO.`),
      output: { status: judgement.status, resultType: judgement.resultType },
    });
  }
  const timing = computeTiming(judgement.resultFigure, chart);
  const timingPerPlaceInline = timing.matches
    .map((m) => `place ${m.place}: ${m.years}y ${m.months}m ${m.days}d`)
    .join("; ");
  const timingPerPlaceLines = timing.matches
    .map((m) => `  place ${m.place}: ${m.years}y ${m.months}m ${m.days}d`)
    .join("\n");
  const timingTotalLine = `  Total: ${timing.totalYears}y ${timing.totalMonths}m ${timing.totalDays}d`;

  trace.push({
    label: "Timing lookup",
    detail:
      (timing.unavailable
        ? "Result figure did not match any Sthir Kundali figure -- timing unavailable."
        : timing.noPlaceMatch
          ? `Result figure matches Sthir house ${timing.sthirHouseId} (Timings Number ${timing.timingNumber}) -- not available in this Prashna Kundali chart (matches no place among the current 16).`
          : `Result figure matches Sthir house ${timing.sthirHouseId} (Timings Number ${timing.timingNumber}) -- found in Prashna Kundali place${timing.matches.length === 1 ? "" : "s"} ${timing.matches.map((m) => m.place).join(", ")}.`) +
      (timing.matches.length > 1
        ? `\nMatched more than one place -- shown separately per place:\n${timingPerPlaceLines}\n${timingTotalLine}`
        : ""),
    output: timing,
  });

  trace.push({
    label: "Timing normalization",
    detail:
      "30 days = 1 month, 12 months = 1 year (with carry)." +
      (timing.matches.length > 1 ? ` Summed across ${timing.matches.length} matched places (${timingPerPlaceInline}) before normalizing.` : ""),
    output: { years: timing.totalYears, months: timing.totalMonths, days: timing.totalDays },
  });

  const quickDuration = computeQuickDuration(judgement.resultFigure, input.shortTiming ?? false);

  trace.push({
    label: "Quick duration (Short Timing)",
    detail:
      quickDuration.sthirHouseId === null
        ? "Result figure did not match any Sthir Kundali figure -- quick duration unavailable."
        : `Short Timing = ${(input.shortTiming ?? false) ? "Yes" : "No"} (${quickDuration.mode.toLowerCase()} mode); matched Sthir house ${quickDuration.sthirHouseId} -> ${quickDuration.count} ${quickDuration.unitLabel}.`,
    output: quickDuration,
  });

  return {
    status: judgement.status,
    formulaHouses: judgement.formulaHouses,
    motherFigureIds,
    inqilabApplied,
    originalChart,
    inqilabSteps: steps,
    sthanBali: judgement.sthanBali,
    judgedBy: judgement.judgedBy,
    witnessQuality: judgement.witnessQuality,
    witnessGrade: judgement.witnessGrade,
    questionHouseFigure: judgement.questionHouseFigure,
    house1Figure: judgement.house1Figure,
    resultFigure: judgement.resultFigure,
    timing,
    quickDuration,
    chart,
    trace,
  };
}
