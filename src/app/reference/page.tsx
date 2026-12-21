"use client";
import { useEffect, useState } from "react";
import GuideReferenceSwitch from "@/components/layout/GuideReferenceSwitch";
import StihirKundaliTable from "@/components/StihirKundaliTable";
import FigureExplorer from "@/components/FigureExplorer";
import HouseExplorer from "@/components/HouseExplorer";
import TimingsChart from "@/components/TimingsChart";
import GlossaryTable from "@/components/GlossaryTable";
import RelationshipDirectory from "@/components/RelationshipDirectory";
import { ChartTables, ClassificationTables, FigureHouseMatrix, PrastarIndex, RemedyIndex, ScenarioTable, SourcesTab, VowelChart } from "@/components/reference/ReferenceTabs";

const GROUPS = [
  { label: "Figures", tabs: ["Stihir Kundali", "Figures", "Classification", "Charts & tables"] },
  { label: "Houses", tabs: ["Houses", "Figure in house", "Relationships", "Scenarios"] },
  { label: "Timing & answers", tabs: ["Timings", "Prastar index", "Vowel chart"] },
  { label: "More", tabs: ["Remedies", "Glossary", "Sources"] },
] as const;
type Tab = (typeof GROUPS)[number]["tabs"][number];
const ALL: readonly string[] = GROUPS.flatMap((g) => g.tabs);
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
          Every table the app uses, to browse and search: the 16 figures and their charts, the houses and what each figure means in them, the
          timing tables, the 128 Prastars, the vowel chart, the remedies, and the sources behind every rule.
        </p>
      </div>
      <div className="grid gap-2 rounded-2xl bg-white/70 p-2 shadow-sm ring-1 ring-black/5 sm:grid-cols-2 lg:grid-cols-4 dark:bg-white/5 dark:ring-white/10">
        {GROUPS.map((g) => (
          <div key={g.label} className="rounded-xl p-1.5">
            <p className="px-1.5 pb-1 text-[11px] font-semibold uppercase tracking-wide text-indigo-700/70 dark:text-indigo-300/70">{g.label}</p>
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
                  {t}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="card">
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
        {tab === "Sources" && <SourcesTab />}
      </div>
    </div>
  );
}
