"use client";
import { useEffect, useState } from "react";
import GuideReferenceSwitch from "@/components/layout/GuideReferenceSwitch";
import StihirKundaliTable from "@/components/StihirKundaliTable";
import FigureExplorer from "@/components/FigureExplorer";
import HouseExplorer from "@/components/HouseExplorer";
import TimingsChart from "@/components/TimingsChart";
import ClassPractices from "@/components/reference/ClassPractices";
import GlossaryTable from "@/components/GlossaryTable";
import RelationshipDirectory from "@/components/RelationshipDirectory";
import { ChartTables, ClassificationTables, FigureHouseMatrix, PrastarIndex, RemedyIndex, ScenarioTable, SourcesTab, VowelChart } from "@/components/reference/ReferenceTabs";

const GROUPS = [
  { label: "Figures", tabs: ["Stihir Kundali", "Figures", "Classification", "Charts & tables"] },
  { label: "Houses", tabs: ["Houses", "Figure in house", "Relationships", "Scenarios"] },
  { label: "Time & answers", tabs: ["Timings", "Prastar index", "Vowel chart"] },
  { label: "More", tabs: ["Remedies", "Glossary", "Class practices", "Sources"] },
] as const;
type Tab = (typeof GROUPS)[number]["tabs"][number];
const ALL: readonly string[] = GROUPS.flatMap((g) => g.tabs);
/** What each tab is, in everyday words. Tab keys stay as they are so saved links keep working. */
const SHOWN: Record<string, [string, string]> = {
  "Stihir Kundali": ["The 16 figures", "The 16 basic figures of Ramal. Each has a name, a ruling planet, an element, a direction and a lucky or unlucky nature."],
  Figures: ["Figure details", "Pick one figure to read everything about it: its meaning, character and what it says in each area of life."],
  Classification: ["Figure groups", "The 16 figures sorted into groups: by element, by direction, by planet, and by whether they are lucky."],
  "Charts & tables": ["Charts & tables", "Reference charts used while reading, such as which figures are strong and how figures combine."],
  Houses: ["House meanings", "What each of the 16 houses (areas of life) stands for. Search by a word such as 'father' or 'job'."],
  "Figure in house": ["Figure in a house", "What it means when a particular figure lands in a particular house."],
  Relationships: ["Relatives", "Which house to read for each relative, such as father, sister-in-law or uncle."],
  Scenarios: ["Situations", "Ready-made setups for common situations such as a job, a loan or a wedding."],
  Timings: ["Timing tables", "How long a result may take: days, months or years."],
  "Prastar index": ["128 patterns", "All 128 patterns your four figures can fall into, each with its 31 classic answers."],
  "Vowel chart": ["Vowel chart", "A quick answer for 16 common questions from the vowel of the question."],
  Remedies: ["Remedies", "Simple remedies for each planet."],
  Glossary: ["Word meanings", "Plain-English meanings of the Ramal words used in this app."],
  "Class practices": ["Class practices", "Business by figure, the pendulum and the 64 cards, as shared in class. They are not from the book and do not change any book answer."],
  Sources: ["Sources", "The books and notes behind the rules, and the choices made where they differed."],
};
const shown = (t: string) => SHOWN[t]?.[0] ?? t;
const slug = (t: string) => t.toLowerCase().replace(/[^a-z]+/g, "-").replace(/^-|-$/g, "");

export default function ReferencePage() {
  const [tab, setTab] = useState<Tab>("Stihir Kundali");
  useEffect(() => {
    const t = new URLSearchParams(window.location.search).get("tab");
    const found = ALL.find((x) => slug(x) === t);
    if (found) setTab(found as Tab);
  }, []);
  function choose(t: Tab) {
    setTab(t);
    window.history.replaceState(null, "", `?tab=${slug(t)}`);
  }
  return (
    <div className="space-y-6">
      <GuideReferenceSwitch current="reference" />
      <div>
        <h1 className="font-display text-3xl font-semibold tracking-tight">Reference</h1>
        <p className="mt-1 max-w-prose text-sm text-black/60 dark:text-white/60">
          Look things up here: the 16 figures, what each house means, timing tables, remedies and the meaning of Ramal words. Choose a topic
          below; a short note says what you are looking at.
        </p>
      </div>
      <div className="grid gap-2 rounded-2xl bg-white/70 p-2 shadow-sm ring-1 ring-black/5 sm:grid-cols-2 lg:grid-cols-4 dark:bg-white/5 dark:ring-white/10">
        {GROUPS.map((g) => (
          <div key={g.label} className="rounded-xl p-1.5">
            <p className="px-1.5 pb-1 text-xs font-semibold uppercase tracking-wide text-indigo-700/70 dark:text-indigo-300/70">{g.label}</p>
            <div className="flex flex-wrap gap-1.5">
              {g.tabs.map((t) => (
                <button
                  key={t}
                  type="button"
                  aria-pressed={tab === t}
                  onClick={() => choose(t)}
                  className={`rounded-lg px-3 py-1.5 text-sm font-semibold transition ${
                    tab === t
                      ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/25"
                      : "text-black/65 hover:bg-indigo-50 hover:text-indigo-700 dark:text-white/65 dark:hover:bg-white/10 dark:hover:text-white"
                  }`}
                >
                  {shown(t)}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="card">
        <p className="mb-4 rounded-xl bg-indigo-50/70 px-4 py-3 text-sm text-indigo-900 ring-1 ring-indigo-100 dark:bg-indigo-400/10 dark:text-indigo-100 dark:ring-indigo-400/20">
          <span className="font-semibold">{shown(tab)}:</span> {SHOWN[tab]?.[1]}
        </p>
        {tab === "Stihir Kundali" && <StihirKundaliTable />}
        {tab === "Figures" && <FigureExplorer />}
        {tab === "Classification" && <ClassificationTables />}
        {tab === "Charts & tables" && <ChartTables />}
        {tab === "Houses" && <HouseExplorer />}
        {tab === "Figure in house" && <FigureHouseMatrix />}
        {tab === "Relationships" && <RelationshipDirectory />}
        {tab === "Scenarios" && <ScenarioTable />}
        {tab === "Timings" && <TimingsChart />}
        {tab === "Prastar index" && <PrastarIndex />}
        {tab === "Vowel chart" && <VowelChart />}
        {tab === "Remedies" && <RemedyIndex />}
        {tab === "Glossary" && <GlossaryTable />}
        {tab === "Class practices" && <ClassPractices />}
        {tab === "Sources" && <SourcesTab />}
      </div>
    </div>
  );
}
