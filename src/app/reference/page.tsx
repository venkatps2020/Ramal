"use client";

import { useState } from "react";
import StihirKundaliTable from "@/components/StihirKundaliTable";
import FigureExplorer from "@/components/FigureExplorer";
import HouseExplorer from "@/components/HouseExplorer";
import TimingsChart from "@/components/TimingsChart";
import GlossaryTable from "@/components/GlossaryTable";
import RelationshipDirectory from "@/components/RelationshipDirectory";

const TABS = ["Stihir Kundali", "Figures", "Houses", "Timings", "Relationships", "Glossary"] as const;
type Tab = (typeof TABS)[number];

export default function ReferencePage() {
  const [tab, setTab] = useState<Tab>("Stihir Kundali");

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold tracking-tight">Reference</h1>
        <p className="mt-1 max-w-prose text-sm text-black/60 dark:text-white/60">
          Static reference material: the 16 canonical figures, the 12 houses, the Timings
          lookup tables, the 124-relationship directory, and the glossary.
        </p>
      </div>

      <div className="flex flex-wrap gap-2 rounded-2xl bg-white/70 p-1.5 shadow-sm ring-1 ring-black/5 dark:bg-white/5 dark:ring-white/10">
        {TABS.map((t) => (
          <button
            key={t}
            type="button"
            aria-pressed={tab === t}
            onClick={() => setTab(t)}
            className={`rounded-xl px-4 py-2 text-sm font-semibold transition ${
              tab === t
                ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/25"
                : "text-black/60 hover:bg-indigo-50 hover:text-indigo-700 dark:text-white/60 dark:hover:bg-white/10 dark:hover:text-white"
            }`}
          >
            {t}
          </button>
        ))}
      </div>
      <div className="card">
      {tab === "Stihir Kundali" && <StihirKundaliTable />}
      {tab === "Figures" && <FigureExplorer />}
      {tab === "Houses" && <HouseExplorer />}
      {tab === "Timings" && <TimingsChart />}
      {tab === "Relationships" && <RelationshipDirectory />}
      {tab === "Glossary" && <GlossaryTable />}
      </div>
    </div>
  );
}
