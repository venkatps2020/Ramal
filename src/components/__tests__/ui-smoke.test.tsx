import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import NewPredictionPage from "@/app/new-prediction/page";
import QuestionPicker from "@/components/QuestionPicker";
import ChainCalculator from "@/components/ChainCalculator";
import CastInputs from "@/components/CastInputs";
import PrastarPanel from "@/components/PrastarPanel";
import WitnessHousePanel from "@/components/WitnessHousePanel";
import HouseCombobox from "@/components/HouseCombobox";
import GuidedProcedurePanel from "@/components/GuidedProcedurePanel";
import HousePageView from "@/components/HousePageView";
import HousesIndex from "@/app/houses/page";
import { ChartTables, ClassificationTables, FigureHouseMatrix, PrastarIndex, RemedyIndex, ScenarioTable, SourcesTab, VowelChart } from "@/components/reference/ReferenceTabs";
import DiceEntry, { applyDie } from "@/components/DiceEntry";
import HistorySummary from "@/components/HistorySummary";
import { BanNotice, InqilabCharts } from "@/components/InqilabFlow";
import { runPrediction } from "@/lib/engines/predict";
import ScenarioPanel from "@/components/ScenarioPanel";
import RelationshipDirectory from "@/components/RelationshipDirectory";
import ReferencePage from "@/app/reference/page";
import { buildPrashnaKundali } from "@/lib/engines/kundali";
import { TOPIC_NOTES } from "@/lib/data/sangraha-topic-map";

// Server-render smoke tests: catch import/runtime errors in the new Phase 1-2 UI without a browser.
describe("new UI renders", () => {
  it("New Prediction page", () => {
    const html = renderToStaticMarkup(<NewPredictionPage />);
    expect(html).toContain("Or one of the 31 classic questions");
    expect(html).toContain("Relationship chaining");
    expect(html).toContain("1. Casting method");
    // right to left: Card 4 is drawn before Card 1 in both the picker and the Shakals cast strip
    const first4 = html.indexOf("Card 4 (House 4)");
    expect(first4).toBeGreaterThan(-1);
    expect(first4).toBeLessThan(html.indexOf("Card 1 (House 1)"));
    expect(html.lastIndexOf("Card 4 (House 4)")).toBeLessThan(html.lastIndexOf("Card 1 (House 1)"));
  });
  it("QuestionPicker: search box, life areas, 16 houses and the 31 topics", () => {
    const html = renderToStaticMarkup(<QuestionPicker onPick={() => {}} />);
    expect(html).toContain("What do you want to ask?");
    expect(html).toContain("Browse by life area");
    expect(html).toContain("Job &amp; career");
    for (let h = 1; h <= 16; h++) expect(html).toContain(`>${h}</span>`);
    expect(html).toContain("31. Trade / Commerce (Vyapar)");
  });
  it("ChainCalculator and CastInputs", () => {
    expect(renderToStaticMarkup(<ChainCalculator onUse={() => {}} />)).toContain("Relationship chaining");
    expect(renderToStaticMarkup(<CastInputs mode="NUMBERS" onUse={() => {}} />)).toContain("Four numbers");
  });
  it("Explanation blocks render on the page parts that calculate something", () => {
    const { chart } = buildPrashnaKundali([2, 13, 14, 5]);
    expect(renderToStaticMarkup(<PrastarPanel chart={chart} highlightTopic={3} />)).toContain("How was the Prastar found?");
    expect(renderToStaticMarkup(<CastInputs mode="NUMBERS" onUse={() => {}} />)).toContain("Four numbers");
    expect(renderToStaticMarkup(<NewPredictionPage />)).toContain("Not cast yet");
  });
  it("PrastarPanel shows topic 13's answer with its note (ruling 22a) and the answer for topic 3", () => {
    const { chart } = buildPrashnaKundali([2, 13, 14, 5]);
    expect(renderToStaticMarkup(<PrastarPanel chart={chart} highlightTopic={13} />)).toContain(TOPIC_NOTES[13].slice(0, 40).replace("'", "&#x27;"));
    const html = renderToStaticMarkup(<PrastarPanel chart={chart} highlightTopic={3} />);
    expect(html).toContain("Prastar 93 of 128");
    expect(html).toContain("Wealth (Dhan)");
  });
  it("Witness house panel and combobox for House 14", () => {
    expect(renderToStaticMarkup(<WitnessHousePanel houseId={14} />)).toContain("Ramal Darpan");
    expect(renderToStaticMarkup(<HouseCombobox value={14} onChange={() => {}} />)).toContain("House 14");
  });
  it("Guided procedure panel shows the 5-step check and a technique table row", () => {
    const { chart } = buildPrashnaKundali([2, 8, 4, 9]);
    const five = renderToStaticMarkup(<GuidedProcedurePanel questionKey="9.2" chart={chart} />);
    expect(five).toContain("5-step H9 &amp; H2 investment check");
    const tech = renderToStaticMarkup(<GuidedProcedurePanel questionKey="7.6" chart={chart} />);
    expect(tech).toContain("Partner&#x27;s direction");
    expect(renderToStaticMarkup(<GuidedProcedurePanel questionKey="1.1" chart={chart} />)).toBe("");
  });
  it("Multi-cast session tools appear for comparison, bracketing and DOB questions", () => {
    const { chart } = buildPrashnaKundali([2, 8, 4, 9]);
    const cmp = renderToStaticMarkup(<GuidedProcedurePanel questionKey="10.3" chart={chart} />);
    expect(cmp).toContain('data-testid="comparison-tool"');
    expect(cmp).toContain("Derived from the sources");
    expect(renderToStaticMarkup(<GuidedProcedurePanel questionKey="5.9" chart={chart} />)).toContain('data-testid="bracket-tool"');
    expect(renderToStaticMarkup(<GuidedProcedurePanel questionKey="5.17" chart={chart} />)).toContain('data-testid="dob-tool"');
    expect(renderToStaticMarkup(<GuidedProcedurePanel questionKey="11.16" chart={chart} />)).toContain("Lucky colour:");
  });
  it("House pages: index lists 16 houses; a house page lists its classical rules and asks for a cast", () => {
    const idx = renderToStaticMarkup(<HousesIndex />);
    for (let h = 1; h <= 16; h++) expect(idx).toContain(`href="/houses/${h}"`);
    const h5 = renderToStaticMarkup(<HousePageView house={5} />);
    expect(h5).toContain("Readings for your chart (16)");
    expect(h5).toContain("About this house");
    expect(h5).toContain('data-testid="at-a-glance"');
    expect(h5).not.toContain("Card 1: #");
    const h13 = renderToStaticMarkup(<HousePageView house={13} />);
    expect(h13).toContain("About this house");
    expect(h13).not.toContain("Readings for your chart");
  });
  it("Phase 7 Reference tabs render their data", () => {
    expect(renderToStaticMarkup(<FigureHouseMatrix />)).toContain("256 of 256 shown");
    expect(renderToStaticMarkup(<ScenarioTable />)).toContain("102 of 102 shown");
    expect(renderToStaticMarkup(<ClassificationTables />)).toContain("Changeable (Munqalib / Dwiswabhav)");
    const charts = renderToStaticMarkup(<ChartTables />);
    for (const t of ["Avdah / Tamtam", "Sopan Chakra", "Vijadah", "Mukabil Drishti", "Element of each house"]) expect(charts).toContain(t);
    expect(renderToStaticMarkup(<PrastarIndex />)).toContain(">128<");
    expect(renderToStaticMarkup(<VowelChart />)).toContain("Will the stolen/missing property be recovered?");
    expect(renderToStaticMarkup(<RemedyIndex />)).toContain("Mercury (Budh)");
    const src = renderToStaticMarkup(<SourcesTab />);
    expect(src).toContain("Ramal_Shastra_Notes_Final.docx");
    expect(src).toContain("Decided (owner rulings)");
    const ref = renderToStaticMarkup(<ReferencePage />);
    for (const t of ["Figure groups", "Charts &amp; tables", "Figure in a house", "Situations", "128 patterns", "Vowel chart", "Remedies", "Sources"]) expect(ref).toContain(t);
  });
  it("Relationship directory lists all 124 rows and the Reference page has the tab", () => {
    const html = renderToStaticMarkup(<RelationshipDirectory />);
    expect(html).toContain("124 of 124 shown");
    expect(html).toContain("Father");
    expect(renderToStaticMarkup(<ReferencePage />)).toContain("Relatives");
  });
  it("Dice entry shows each throw's Shakal number and name, and toggling a die changes the figure", () => {
    const html = renderToStaticMarkup(<DiceEntry ids={[1, 2, 3, 4]} onChange={() => {}} />);
    expect(html).toContain("Shakal #1 Lahyan");
    expect(html).toContain("Shakal #4 Jamaat");
    expect(html).toContain("Shakal 1 (House 1)");
    // Right to left: House 4 is drawn first (leftmost), House 1 last (rightmost).
    expect(html.indexOf("Shakal 4 (House 4)")).toBeLessThan(html.lastIndexOf("Shakal 1 (House 1)"));
    // Lahyan 0--- ; make the Air die a Bindu -> 00-- = Nusrat-ul-Kharij (#10)
    expect(applyDie([1, 2, 3, 4], 0, 1, "0")).toEqual([10, 2, 3, 4]);
    // Jamaat ---- ; make the Earth die a Bindu -> ---0 = Ankeesh (#7)
    expect(applyDie([1, 2, 3, 4], 3, 3, "0")).toEqual([1, 2, 3, 7]);
  });
  it("Scenario panel shows rule, witness houses and sections", () => {
    const { chart } = buildPrashnaKundali([2, 8, 4, 9]);
    const html = renderToStaticMarkup(<ScenarioPanel index={0} chart={chart} type="AGAM" />);
    expect(html).toContain("Witness houses");
    expect(html).toContain("Direct read of House 1");
  });
  it("History list renders old and new entries", () => {
    const base = { id: "1", createdAt: "2026-12-18T00:00:00.000Z", motherFigureIds: [1, 2, 3, 4] as [number, number, number, number], questionHouse: 7, questionType: "AGAM" as const, shortTiming: false, status: "YES" as const, sthanBali: false, timingSummary: null };
    const html = renderToStaticMarkup(<HistorySummary entries={[{ ...base, id: "a", formulaHouses: [7, 1], method: "AUTO" }, base]} onClear={() => {}} />);
    expect(html).toContain("recent predictions (2)");
  });
  it("Ban notice refuses and offers to proceed; Inqilab charts show original, formulas and new chart", () => {
    const blocked = runPrediction({ draw: { figureIds: [1, 1, 4, 9] }, questionHouse: 7, questionType: "AGAM" });
    const notice = renderToStaticMarkup(<BanNotice result={blocked} onInqilab={() => {}} />);
    expect(notice).toContain("Do not give an answer today.");
    expect(notice).toContain("I still want to proceed");
    const recast = runPrediction({ draw: { figureIds: [1, 1, 4, 9] }, questionHouse: 7, questionType: "AGAM", inqilab: true });
    const charts = renderToStaticMarkup(<InqilabCharts result={recast} />);
    expect(charts).toContain("Old 16 Shakals, for reference");
    expect(charts).toContain("New H1 = H13 + H1");
    expect(charts).toContain("New H4 = H16 + H10");
    expect(charts).toContain("New 16 Shakals after Inqilab");
    expect(charts.indexOf("Old 16 Shakals, for reference")).toBeLessThan(charts.indexOf("New 16 Shakals after Inqilab"));
    const abandoned = renderToStaticMarkup(
      <InqilabCharts result={runPrediction({ draw: { figureIds: [4, 4, 4, 4] }, questionHouse: 7, questionType: "AGAM", inqilab: true })} />
    );
    expect(abandoned).toContain("abandon the reading");
    expect(renderToStaticMarkup(<BanNotice result={recast} onInqilab={() => {}} />)).toBe("");
  });
  it("CSV records the witness grade", async () => {
    const { buildPredictionCsv } = await import("@/lib/export");
    const result = runPrediction({ draw: { figureIds: [2, 8, 4, 9] }, questionHouse: 14, questionType: "AGAM" });
    const csv = buildPredictionCsv({ createdAt: "x", motherFigureIds: [2, 8, 4, 9], questionHouse: 14, questionType: "AGAM", shortTiming: false, gender: "FEMALE", result });
    expect(csv).toMatch(/Witness grade \(notes 9\.1\),(Rock-solid|Shaky|Average)/);
  });
});
