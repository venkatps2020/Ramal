"use client";
import { useMemo, useState } from "react";
import Explain from "@/components/Explain";
import { searchRelationships } from "@/lib/relationship-search";

/** Browsable, searchable table of the notes' 124 relationship derivations (section 3.3). */
export default function RelationshipDirectory() {
  const [query, setQuery] = useState("");
  const [house, setHouse] = useState<number | null>(null);
  const rows = useMemo(() => searchRelationships(query, house), [query, house]);
  return (
    <div className="space-y-3">
      <p className="max-w-prose text-sm text-black/60 dark:text-white/60">
        Every derivation follows the inclusive counting rule (Start + N - 1, wrapping around 16). Find the target house for
        a relative, then add House 1 for the Yes/No.
      </p>
      <div className="flex flex-wrap items-end gap-3">
        <div className="min-w-[16rem] flex-1">
          <label className="block text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">Search</label>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. father, sister, in-law, uncle"
            className="mt-1 w-full rounded-lg border border-black/15 bg-transparent px-2 py-1.5 text-sm dark:border-white/15"
          />
        </div>
        <div>
          <label className="block text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">Target house</label>
          <select
            value={house ?? ""}
            onChange={(e) => setHouse(e.target.value ? Number(e.target.value) : null)}
            className="mt-1 rounded-lg border border-black/15 bg-transparent px-2 py-1.5 text-sm dark:border-white/15"
          >
            <option value="">All</option>
            {Array.from({ length: 16 }, (_, i) => i + 1).map((h) => (
              <option key={h} value={h}>
                House {h}
              </option>
            ))}
          </select>
        </div>
        <p className="pb-1.5 text-xs text-black/50 dark:text-white/50">
          {rows.length} of 124 shown
        </p>
      </div>
      <Explain
        lines={[
          "Start at the house of the first person named and count forward for each further relative: moving N houses ahead is Start + N - 1 (the starting house counts as 1).",
          "If the count passes 16, subtract 16 and carry on.",
          "The house reached is the relative's house; House 1 is then added to it (when the table shows + H1).",
          "Example from the notes: father's younger brother starts at House 4 (father), adds House 3 (younger sibling): 4 + 3 - 1 = House 6.",
        ]}
        label="How are these houses counted?"
      />
      <div className="overflow-x-auto rounded-lg border border-black/10 dark:border-white/10">
        <table className="w-full text-left text-sm">
          <thead className="bg-black/5 text-xs uppercase tracking-wide dark:bg-white/5">
            <tr>
              <th className="px-3 py-2">#</th>
              <th className="px-3 py-2">Relationship</th>
              <th className="px-3 py-2">Step-by-step count</th>
              <th className="px-3 py-2">Target house</th>
              <th className="px-3 py-2">Detail</th>
            </tr>
          </thead>
          <tbody>
            {rows.length === 0 && (
              <tr>
                <td colSpan={5} className="px-3 py-4 text-black/50 dark:text-white/50">
                  No relationship matched.
                </td>
              </tr>
            )}
            {rows.map((r) => (
              <tr key={r.no} className="border-t border-black/10 align-top dark:border-white/10">
                <td className="px-3 py-2 text-black/50 dark:text-white/50">{r.no}</td>
                <td className="px-3 py-2 font-medium">{r.relation}</td>
                <td className="px-3 py-2">{r.steps}</td>
                <td className="whitespace-nowrap px-3 py-2">
                  House {r.targetHouse}
                  {r.plusH1 ? " + H1" : ""}
                </td>
                <td className="px-3 py-2 text-black/60 dark:text-white/60">{r.targetNote}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
