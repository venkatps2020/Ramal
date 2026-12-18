import { describe, it, expect } from "vitest";
import { buildPredictionCsv } from "@/lib/export";
import { describeEntry, methodLabel } from "@/lib/question-description";
import { runPrediction } from "@/lib/engines/predict";
import { JUDGEMENT_RULES } from "@/lib/engines/judgement";

const SAMPLE_DRAW: [number, number, number, number] = [2, 8, 4, 9];

function sampleInput() {
  const result = runPrediction({
    draw: { figureIds: SAMPLE_DRAW },
    questionHouse: 7,
    questionType: "NIRGAM",
  });
  return {
    createdAt: "2026-08-27T00:00:00.000Z",
    motherFigureIds: SAMPLE_DRAW,
    questionHouse: 7,
    questionType: "NIRGAM" as const,
    shortTiming: false,
    gender: "FEMALE" as const,
    result,
  };
}

describe("buildPredictionCsv", () => {
  it("includes the summary, chart, trace, and all Judgement Library rows", () => {
    const csv = buildPredictionCsv(sampleInput());
    expect(csv).toContain("Ramal Prediction Report");
    expect(csv).toContain("Summary");
    expect(csv).toContain("House,7");
    expect(csv).toContain("16-place Prashna Kundali");
    expect(csv).toContain("Calculation Trace");
    expect(csv).toContain("Judgement Library");

    const judgementSection = csv.split("Judgement Library\n")[1];
    const judgementRows = judgementSection.split("\n").slice(1).filter((line) => line.length > 0);
    expect(judgementRows.length).toBe(JUDGEMENT_RULES.length);
  });

  it("quotes fields containing commas, quotes, or newlines per RFC 4180", () => {
    const csv = buildPredictionCsv(sampleInput());
    // Trace details are multi-clause sentences; at least one contains a comma and must be quoted.
    const traceSection = csv.split("Calculation Trace")[1].split("Judgement Library")[0];
    expect(traceSection).toMatch(/"[^"]*,[^"]*"/);
  });

  it("is deterministic for the same input", () => {
    const input = sampleInput();
    expect(buildPredictionCsv(input)).toBe(buildPredictionCsv(input));
  });

  it("records method, formula, picked question, topic and scenario when given", () => {
    const base = sampleInput();
    const csv = buildPredictionCsv({
      ...base,
      method: "AUTO",
      topicNo: 3,
      questionLabel: "Wealth (Dhan) (Sangraha question 3)",
      questionKey: "2.2",
      scenarioIndex: 0,
    });
    expect(csv).toContain("Method,Standard (Target House + House 1)");
    expect(csv).toContain("Formula,H7 + H1");
    expect(csv).toContain("Sangraha topic,3. Wealth (Dhan)");
    expect(csv).toContain("Question picked,Wealth (Dhan) (Sangraha question 3)");
    expect(csv).toContain("Notes question,House 2 question 2");
    expect(csv).toContain("Scenario,");
  });

  it("labels Direct, witness-house and multi-house methods in plain words", () => {
    expect(methodLabel("DIRECT", 4, [4])).toBe("Direct (no +1)");
    expect(methodLabel("AUTO", 5, [5])).toMatch(/House 5 is never added/);
    expect(methodLabel("AUTO", 13, [13])).toMatch(/witness house/);
    expect(methodLabel("AUTO", 12, [7, 12, 1])).toMatch(/Scenario formula/);
    expect(methodLabel("ADD_H1", 7, [7, 1])).toBe("Standard (Target House + House 1)");
  });

  it("describes a history entry with formula, method, topic and picked question; old entries give nothing", () => {
    const old = { id: "1", createdAt: "x", motherFigureIds: [1, 2, 3, 4] as [number, number, number, number], questionHouse: 7, questionType: "AGAM" as const, shortTiming: false, status: "YES" as const, sthanBali: false, timingSummary: null };
    expect(describeEntry(old)).toEqual([]);
    const parts = describeEntry({ ...old, formulaHouses: [7, 12, 1], method: "AUTO", topicNo: 16, questionLabel: "Marriage (Sangraha question 16)", inqilabApplied: true });
    expect(parts[0]).toBe("Formula H7 + H12 + H1 (Scenario formula (houses added tier by tier))");
    expect(parts).toContain("Topic 16. Marriage");
    expect(parts).toContain("Marriage (Sangraha question 16)");
    expect(parts).toContain("Inqilab re-cast");
  });
});
