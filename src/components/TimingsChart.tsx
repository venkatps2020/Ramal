"use client";

import { useState } from "react";
import Explain from "@/components/Explain";
import { TIMING_BLOCKS } from "@/lib/data/timings";

/** All 16 Timings blocks (one per Sthir figure), each a 16-place Days/Months/Years table. Every block is open by default; each can be hidden. */
export default function TimingsChart() {
  const [closed, setClosed] = useState<Set<number>>(new Set());

  return (
    <div className="space-y-6">
      <p className="max-w-prose text-sm text-black/60 dark:text-white/60">
        The 16 Timings blocks used by the Timing lookup: each block belongs to one Sthir figure
        (by the block number shown as &quot;Timings table block&quot; in the Sthir Kundali) and lists Days/Months/Years for every one of the 16 possible
        Prashna Kundali places the result figure could be found at.
      </p>

      <Explain
        lines={[
          "Find the result figure of the question (the answer figure).",
          "Pick the block given for that figure in the Timings table block column of the Sthir Kundali.",
          "Find the Prashna Kundali place(s) where the same figure sits; that row gives the time in Years, Months and Days.",
          "If the figure sits in no place of the chart, the quick duration is used instead.",
        ]}
        label="How is the timing read from this table?"
      />
      <div className="divide-y divide-black/10 rounded-lg border border-black/10 dark:divide-white/10 dark:border-white/10">
        {TIMING_BLOCKS.map((block) => {
          const open = !closed.has(block.timingNumber);
          return (
            <div key={block.timingNumber}>
              <button
                type="button"
                onClick={() =>
                  setClosed((prev) => {
                    const next = new Set(prev);
                    if (next.has(block.timingNumber)) next.delete(block.timingNumber);
                    else next.add(block.timingNumber);
                    return next;
                  })
                }
                className="flex w-full items-center justify-between px-3 py-2 text-left text-sm hover:bg-black/5 dark:hover:bg-white/5"
              >
                <span>
                  <span className="font-medium">Block {block.timingNumber}. {block.shakalName}</span>{" "}
                  <span className="text-black/60 dark:text-white/60">
                    &middot; original house {block.originalHouse}
                  </span>
                </span>
                <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-100 transition hover:bg-indigo-100 dark:bg-indigo-400/10 dark:text-indigo-200 dark:ring-indigo-400/20">
                  {open ? "Hide" : "Show"}
                </span>
              </button>
              {open && (
                <div className="overflow-x-auto px-3 pb-3">
                  {/* Laid out like the Final book (pp. 105-111): places run across the top in the book's order, then Days, Months and Years rows. */}
                  <table className="w-full min-w-[640px] border-collapse text-center text-sm">
                    <thead>
                      <tr className="border border-black/20 dark:border-white/20">
                        <th className="border border-black/20 px-2 py-1 text-left font-semibold dark:border-white/20">Place</th>
                        {block.entries.map((entry) => (
                          <th key={entry.place} className="border border-black/20 px-2 py-1 font-semibold dark:border-white/20">
                            {entry.place}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {(
                        [
                          ["Days", "days"],
                          ["Months", "months"],
                          ["Years", "years"],
                        ] as const
                      ).map(([label, key]) => (
                        <tr key={key}>
                          <th className="border border-black/20 px-2 py-1 text-left font-semibold dark:border-white/20">{label}</th>
                          {block.entries.map((entry) => (
                            <td key={entry.place} className="border border-black/20 px-2 py-1 dark:border-white/20">
                              {entry[key]}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
