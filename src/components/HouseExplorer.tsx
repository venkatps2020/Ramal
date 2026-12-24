"use client";

import { useState } from "react";
import { searchHouseMeanings } from "@/lib/house-meaning-search";
import HouseDetailPanel from "@/components/HouseDetailPanel";
import HouseCheatSheet from "@/components/HouseCheatSheet";

/** Browsable grid of all 12 houses; click one for its full HouseDetailPanel breakdown. */
export default function HouseExplorer() {
  const [selected, setSelected] = useState<number | null>(null);

  const [query, setQuery] = useState("");
  const searching = query.trim() !== "";
  const results = searchHouseMeanings(query);

  return (
    <div className="space-y-6">
      <input
        type="search"
        aria-label="Search the houses"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          setSelected(null);
        }}
        placeholder="Search, e.g. father, job, loan"
        className="w-full max-w-md rounded-lg border border-black/15 bg-transparent px-3 py-2 text-sm dark:border-white/15"
      />
      {searching ? (
        <p className="text-sm text-black/60 dark:text-white/60" role="status">
          {results.length === 0 ? "No house matches that word. Try a shorter or simpler word." : `${results.length} house(s) match, best first. Pick one to see its details.`}
        </p>
      ) : (
        <>
      <HouseCheatSheet />
      <p className="max-w-prose text-sm text-black/60 dark:text-white/60">
        All 12 houses of the Prashna Kundali. Pick one to see its full breakdown -- Direct source
        fields (green) and Interpretive fields (amber) organized by category.
      </p>
        </>
      )}

      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3">
        {results.map(({ house, snippet }) => (
          <button
            key={house.id}
            type="button"
            onClick={() => setSelected((prev) => (prev === house.id ? null : house.id))}
            className={`rounded-lg border p-3 text-left transition ${
              selected === house.id
                ? "border-[#4f46e5] bg-[#4f46e5]/10 dark:border-[#a5b4fc] dark:bg-[#a5b4fc]/10"
                : "border-black/10 hover:border-[#4f46e5]/40 dark:border-white/10 dark:hover:border-[#a5b4fc]/40"
            }`}
          >
            <p className="text-xs uppercase tracking-wide text-black/40 dark:text-white/40">
              House {house.id} &middot; {house.figureName}
            </p>
            <p className="mt-0.5 text-sm font-semibold text-black/85 dark:text-white/85">{house.primaryTheme}</p>
            {searching && snippet && (
              <p className="mt-1 text-xs text-black/55 dark:text-white/55">
                {snippet}
              </p>
            )}
          </button>
        ))}
      </div>

      {selected !== null && <HouseDetailPanel houseId={selected} />}
    </div>
  );
}
