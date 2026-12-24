"use client";

import { useState } from "react";
import { searchHouseMeanings } from "@/lib/house-meaning-search";
import HouseDetailPanel from "@/components/HouseDetailPanel";
import HouseCheatSheet from "@/components/HouseCheatSheet";

function Highlight({ text, term }: { text: string; term: string }) {
  const escaped = term.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return (
    <>
      {text.split(new RegExp(`(${escaped})`, "gi")).map((part, i) => (i % 2 ? <mark key={i} className="rounded bg-amber-200 text-black">{part}</mark> : part))}
    </>
  );
}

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
          {results.length === 0 ? "No house matches that word. Try a shorter or simpler word." : `${results.length} house(s) match, best first. The matching lines are listed below each house.`}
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

      <div className={searching ? "space-y-3" : "grid grid-cols-1 gap-2 sm:grid-cols-2 md:grid-cols-3"}>
        {results.map(({ house, matches }) => {
          const open = selected === house.id;
          const tile = (
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setSelected(open ? null : house.id)}
              className={`w-full rounded-lg border p-3 text-left transition ${
                open
                  ? "border-[#4f46e5] bg-[#4f46e5]/10 dark:border-[#a5b4fc] dark:bg-[#a5b4fc]/10"
                  : "border-black/10 hover:border-[#4f46e5]/40 dark:border-white/10 dark:hover:border-[#a5b4fc]/40"
              }`}
            >
              <p className="text-xs uppercase tracking-wide text-black/40 dark:text-white/40">
                House {house.id} &middot; {house.figureName}
              </p>
              <p className="mt-0.5 text-sm font-semibold text-black/85 dark:text-white/85">{house.primaryTheme}</p>
              {searching && <p className="mt-1 text-xs text-indigo-700 dark:text-indigo-300">{open ? "Hide full details" : "Show full details"}</p>}
            </button>
          );
          if (!searching) return <div key={house.id}>{tile}</div>;
          return (
            <div key={house.id} className="space-y-2">
              {tile}
              {matches.map((g) => (
                <div key={g.label} className="px-3 text-sm">
                  <p className="field-label">{g.label}</p>
                  <ul className="list-disc space-y-0.5 pl-5">
                    {g.lines.map((line) => (
                      <li key={line}>
                        <Highlight text={line} term={query.trim()} />
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              {open && <HouseDetailPanel houseId={house.id} />}
            </div>
          );
        })}
      </div>

      {!searching && selected !== null && <HouseDetailPanel houseId={selected} />}
    </div>
  );
}
