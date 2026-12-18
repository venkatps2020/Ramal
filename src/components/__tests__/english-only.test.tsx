import { describe, it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import NewPredictionPage from "@/app/new-prediction/page";
import ReferencePage from "@/app/reference/page";
import HomePage from "@/app/page";
import GlossaryTable from "@/components/GlossaryTable";
import StihirKundaliTable from "@/components/StihirKundaliTable";
import FigureExplorer from "@/components/FigureExplorer";
import HouseExplorer from "@/components/HouseExplorer";
import HouseDetailPanel from "@/components/HouseDetailPanel";
import FigureDetailPanel from "@/components/FigureDetailPanel";
import TimingsChart from "@/components/TimingsChart";
import RelationshipDirectory from "@/components/RelationshipDirectory";
import JudgementResults from "@/components/JudgementResults";
import WitnessHousePanel from "@/components/WitnessHousePanel";
import GuidedProcedurePanel from "@/components/GuidedProcedurePanel";
import ScenarioPanel from "@/components/ScenarioPanel";
import { InqilabCharts } from "@/components/InqilabFlow";
import { buildPrashnaKundali } from "@/lib/engines/kundali";
import { runPrediction } from "@/lib/engines/predict";
import { NOTES_QUESTIONS } from "@/lib/data/notes-questions";
import { NOTES_SCENARIOS } from "@/lib/data/notes-scenarios";
import { PRASTARS } from "@/lib/data/prastar";
import { FIGURES } from "@/lib/data/figures";
import HousesIndex from "@/app/houses/page";
import HousePageView from "@/components/HousePageView";
import PageBlocks from "@/components/PageBlocks";
import StrengthPanel from "@/components/StrengthPanel";
import QuickMethodsPage from "@/app/quick-methods/page";
import GuidePage from "@/app/guide/page";
import PrastarWalkthrough from "@/app/prastar/page";
import * as RT from "@/components/reference/ReferenceTabs";
import RemedyHints from "@/components/RemedyHints";
import BeforeCasting from "@/components/BeforeCasting";
import { QUICK } from "@/lib/data/quick-methods";
import { CHEAT_SHEET, CLASSICAL_RULE_TEXT, HOUSE_PAGES } from "@/lib/data/house-pages";
import { CLASSICAL_RULES } from "@/lib/data/house-rules";
import { readRule } from "@/lib/engines/house-rules";

// Owner ruling 2026-12-18: English only on screen. No Devanagari character may reach any rendered view.
const DEV = /[\u0900-\u097F]/;
const noHindi = (html: string, where: string) => {
  const m = html.match(/.{0,40}[\u0900-\u097F]+.{0,20}/);
  expect(m, `${where}: ${m?.[0]}`).toBeNull();
};

describe("no Hindi on screen", () => {
  it("pages and reference tabs", () => {
    noHindi(renderToStaticMarkup(<HomePage />), "home");
    noHindi(renderToStaticMarkup(<NewPredictionPage />), "new prediction");
    noHindi(renderToStaticMarkup(<ReferencePage />), "reference");
    noHindi(renderToStaticMarkup(<GlossaryTable />), "glossary");
    noHindi(renderToStaticMarkup(<StihirKundaliTable />), "stihir kundali");
    noHindi(renderToStaticMarkup(<FigureExplorer />), "figures");
    noHindi(renderToStaticMarkup(<HouseExplorer />), "houses");
    noHindi(renderToStaticMarkup(<TimingsChart />), "timings");
    noHindi(renderToStaticMarkup(<RelationshipDirectory />), "relationships");
    for (let h = 1; h <= 12; h++) noHindi(renderToStaticMarkup(<HouseDetailPanel houseId={h} />), `house ${h}`);
    for (const f of FIGURES) noHindi(renderToStaticMarkup(<FigureDetailPanel figureId={f.id} />), `figure ${f.id}`);
    for (let h = 13; h <= 16; h++) noHindi(renderToStaticMarkup(<WitnessHousePanel houseId={h} />), `witness ${h}`);
  });

  it("judgement library, guided procedures, scenarios and Inqilab across draws", () => {
    for (const d of [[2, 8, 4, 9], [3, 6, 10, 12], [5, 5, 11, 14], [1, 7, 13, 2], [16, 15, 9, 8]] as [number, number, number, number][]) {
      const { chart } = buildPrashnaKundali(d);
      noHindi(renderToStaticMarkup(<JudgementResults chart={chart} ctx={{ gender: "MALE", motherFigureIds: d }} />), `judgement ${d}`);
      noHindi(renderToStaticMarkup(<JudgementResults chart={chart} ctx={{ gender: "FEMALE", motherFigureIds: d }} />), `judgement ${d}`);
      for (const q of NOTES_QUESTIONS.filter((x) => x.note))
        noHindi(renderToStaticMarkup(<GuidedProcedurePanel questionKey={`${q.house}.${q.no}`} chart={chart} />), `guided ${q.house}.${q.no}`);
      for (let i = 0; i < NOTES_SCENARIOS.length; i++)
        noHindi(renderToStaticMarkup(<ScenarioPanel index={i} chart={chart} type="AGAM" />), `scenario ${i}`);
    }
    noHindi(renderToStaticMarkup(<InqilabCharts result={runPrediction({ draw: { figureIds: [1, 1, 4, 9] }, questionHouse: 7, questionType: "AGAM", inqilab: true })} />), "inqilab");
  });

  it("every English data string shown on screen", () => {
    for (const p of PRASTARS) for (const a of p.answers) expect(DEV.test(a), `Prastar ${p.number}: ${a}`).toBe(false);
    for (const q of NOTES_QUESTIONS) expect(DEV.test(q.topic + q.question + q.rule), `${q.house}.${q.no}`).toBe(false);
    for (const s of NOTES_SCENARIOS) expect(DEV.test(s.scenario + s.rule + s.witness + s.final)).toBe(false);
  });
  it("house pages: index, every house, every notes section and every classical rule reading", () => {
    noHindi(renderToStaticMarkup(<HousesIndex />), "houses index");
    noHindi(renderToStaticMarkup(<QuickMethodsPage />), "quick methods");
    noHindi(renderToStaticMarkup(<GuidePage />), "guide");
    noHindi(renderToStaticMarkup(<PrastarWalkthrough />), "31 answers");
    for (const [name, C] of Object.entries(RT)) noHindi(renderToStaticMarkup(<C />), `reference ${name}`);
    noHindi(renderToStaticMarkup(<BeforeCasting />), "before casting");
    expect(DEV.test(JSON.stringify(QUICK))).toBe(false);
    noHindi(renderToStaticMarkup(<PageBlocks blocks={CHEAT_SHEET} />), "cheat sheet");
    for (let h = 1; h <= 16; h++) {
      noHindi(renderToStaticMarkup(<HousePageView house={h} />), `house page ${h}`);
      for (const sec of HOUSE_PAGES[h].subsections) noHindi(renderToStaticMarkup(<PageBlocks blocks={sec.blocks} />), `house ${h} ${sec.title}`);
    }
    for (const [k, t] of Object.entries(CLASSICAL_RULE_TEXT)) expect(DEV.test(t.join(" ")), k).toBe(false);
    for (const d of [[2, 8, 4, 9], [3, 6, 10, 12], [5, 5, 11, 14], [16, 15, 9, 8]] as [number, number, number, number][]) {
      const { chart } = buildPrashnaKundali(d);
      for (let h = 1; h <= 16; h++) noHindi(renderToStaticMarkup(<StrengthPanel chart={chart} house={h} result={chart[h]} />), `strength ${h}`);
      for (let h = 1; h <= 16; h++) noHindi(renderToStaticMarkup(<RemedyHints house={h} houseFigure={chart[h]} result={chart[1]} />), `remedies ${h}`);
      for (const r of CLASSICAL_RULES) {
        const out = readRule(r, chart, { second: chart });
        expect(DEV.test([...out.working, ...out.lines.map((l) => l.text), r.question, r.check, r.advice ?? ""].join(" ")), r.key).toBe(false);
      }
    }
  });
});
