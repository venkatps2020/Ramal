"use client";
import { useState } from "react";
import { explainChart } from "@/lib/explain";
import type { PrashnaChart } from "@/lib/types";

/** Place-by-place derivation of the 16-place Prashna Kundali. */
export default function ChartExplanation({ chart, motherIds, inqilab = false }: { chart: PrashnaChart; motherIds: [number, number, number, number]; inqilab?: boolean }) {
  const [open, setOpen] = useState(false);
  const rows = explainChart(chart, motherIds, inqilab);
  return (
    <div className="mt-2">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-100 transition hover:bg-indigo-100 dark:bg-indigo-400/10 dark:text-indigo-200 dark:ring-indigo-400/20 print:hidden"
      >
        {open ? "Hide how the 16 places were built" : "How were the 16 places built?"}
      </button>
      <div className={`mt-2 overflow-x-auto ${open ? "" : "hidden print:block"}`}>
        <table className="w-full text-left text-xs">
          <thead className="bg-black/5 uppercase tracking-wide dark:bg-white/5">
            <tr>
              <th className="px-2 py-1">Place</th>
              <th className="px-2 py-1">Figure</th>
              <th className="px-2 py-1">How it was built</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.place} className="border-t border-black/10 align-top dark:border-white/10">
                <td className="px-2 py-1 font-mono">{r.place}</td>
                <td className="px-2 py-1">{r.figure}</td>
                <td className="px-2 py-1">
                  <div>{r.how}</div>
                  {r.detail.map((d, i) => (
                    <div key={i} className="font-mono text-black/55 dark:text-white/55">
                      {d}
                    </div>
                  ))}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
