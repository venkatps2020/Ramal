"use client";

import { useState } from "react";
import { FIGURES, auspiciousnessRank } from "@/lib/data/figures";
import { FIGURE_NAME_GLOSS, type GlossConfidence } from "@/lib/data/figure-name-glosses";
import { patternsEqual } from "@/lib/engines/figure";
import { NOTES_RANK } from "@/lib/data/figure-notes-rank";
import FigureGlyph from "@/components/FigureGlyph";
import type { PrashnaChart } from "@/lib/types";

const GLOSS_STYLE: Record<GlossConfidence, string> = {
  high: "text-black/60 dark:text-white/60",
  medium: "text-black/45 dark:text-white/45",
  uncertain: "italic text-black/35 dark:text-white/35",
};

/** Full "Stihir Kundali" sheet reference table: the 16 fixed canonical figures. Collapsed by default. */
export default function StihirKundaliTable({ chart }: { chart?: PrashnaChart | null }) {
  const [open, setOpen] = useState(false);
  const [byRank, setByRank] = useState(false);
  const rows = byRank ? [...FIGURES].sort((a, b) => auspiciousnessRank(a.id) - auspiciousnessRank(b.id) || a.id - b.id) : FIGURES;

  function matchedPlaces(figureId: number): number[] {
    if (!chart) return [];
    const pattern = FIGURES.find((f) => f.id === figureId)!.pattern;
    const places: number[] = [];
    for (let place = 1; place <= 16; place++) {
      if (patternsEqual(chart[place], pattern)) places.push(place);
    }
    return places;
  }

  return (
    <section className="mt-8">
      <h2 className="font-display text-lg font-semibold">Stihir Kundali (reference)</h2>
      <p className="mt-1 text-sm text-black/60 dark:text-white/60">
        The 16 canonical figures, fixed and unchanging.
        {chart && " Rows highlighted below appear somewhere in the current 16-place Prashna Kundali."}
      </p>
      <p className="mt-1 text-xs text-black/45 dark:text-white/45">
        &quot;English gloss&quot; below is mostly <span className="italic">not</span> a sourced translation -- most
        entries are a best-effort Arabic/Urdu etymology guess, shown lighter/italic the less confident it is. A few
        (marked &quot;owner-confirmed&quot;) were supplied directly by the project owner instead.
      </p>
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="mt-2 inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-100 transition hover:bg-indigo-100 dark:bg-indigo-400/10 dark:text-indigo-200 dark:ring-indigo-400/20"
      >
        {open ? "Hide table" : "Show table"}
      </button>
      {open && (
      <>
      <h3 className="mt-3 text-xs font-semibold">What each column means</h3>
      <ul className="mt-1 list-disc space-y-1 pl-5 text-xs text-black/60 dark:text-white/60">
        <li><span className="font-semibold">#</span>: The figure&apos;s number, 1 to 16. It is also its fixed house in the Sthir Kundali (places 13 to 16 are the witnesses).</li>
        <li><span className="font-semibold">Figure</span>: The drawing of the figure, four rows from top to bottom.</li>
        <li><span className="font-semibold">Name</span>: The figure&apos;s name.</li>
        <li><span className="font-semibold">English gloss</span>: What the name means, mostly a best guess (see the note above).</li>
        <li><span className="font-semibold">Pattern</span>: The same drawing typed out, top row first: 0 is a dot (Bindu) and - is a line (Rekha).</li>
        <li><span className="font-semibold">Lord</span>: The ruling planet. Used for answers such as the weekday, and for remedies.</li>
        <li><span className="font-semibold">Type</span>: AGAM is incoming: something arrives. NIRGAM is outgoing: something leaves.</li>
        <li><span className="font-semibold">Nature</span>: DAKHIL entering, KHARIJ exiting, SABIT fixed (stays as it is), MUNQALIB changeable. DAKHIL and SABIT are AGAM; KHARIJ and MUNQALIB are NIRGAM.</li>
        <li><span className="font-semibold">Auspiciousness</span>: How good or bad the figure is, in words.</li>
        <li><span className="font-semibold">Rank</span>: Auspiciousness as a number across all 16 figures: 1 is the best. Figures at the same level share a rank.</li>
        <li><span className="font-semibold">Notes rank</span>: The Rank printed in the notes (section 2.1): 1 to 8 within the AGAM group and within the NIRGAM group. It does not say good or bad. Jamaat and Utpatul Dakhil are both 4th, as in the course&apos;s handwritten Shakal Ranking sheet.</li>
        <li><span className="font-semibold">Gender</span>: Male or female figure. Used where a question asks about a man or a woman.</li>
        <li><span className="font-semibold">Direction</span>: The compass direction of the figure. Used for questions about where something or someone is.</li>
        <li><span className="font-semibold">Element</span>: Fire, Air, Water or Earth. Used in judging the figure&apos;s strength.</li>
        <li><span className="font-semibold">Raashi</span>: The zodiac sign linked to the figure.</li>
        <li><span className="font-semibold">Timings table block</span>: Which of the 16 blocks in the Timings table to read when this figure is the answer. In that block, take the rows for the places where the figure appears in your Prashna Kundali. It is not a duration or a rank.</li>
        {chart && <li><span className="font-semibold">Places</span>: where this figure appears in your current Prashna Kundali.</li>}
      </ul>
      <p className="mt-2 text-xs">
        <button type="button" onClick={() => setByRank((v) => !v)} className="font-semibold text-indigo-700 underline dark:text-indigo-300">
          {byRank ? "Show in figure order" : "Sort by rank"}
        </button>
      </p>
      <div className="mt-3 overflow-x-auto rounded-lg border border-black/10 dark:border-white/10">
        <table className="w-full min-w-[1100px] text-sm">
          <thead>
            <tr className="border-b border-black/10 text-left text-xs uppercase tracking-wide text-black/50 dark:border-white/10 dark:text-white/50">
              <th className="px-3 py-2">#</th>
              <th className="px-3 py-2">Figure</th>
              <th className="px-3 py-2">Name</th>
              <th className="px-3 py-2">English gloss</th>
              <th className="px-3 py-2">Pattern</th>
              <th className="px-3 py-2">Lord</th>
              <th className="px-3 py-2">Type</th>
              <th className="px-3 py-2">Nature</th>
              <th className="px-3 py-2">Auspiciousness</th>
              <th className="px-2 py-2" title="1 = most auspicious of all 16 figures; figures at the same level share a rank">Rank</th>
              <th className="px-2 py-2" title="The Rank printed in the notes: the figure's order within its own group, Agam or Nirgam">Notes rank</th>
              <th className="px-3 py-2">Gender</th>
              <th className="px-3 py-2">Direction</th>
              <th className="px-3 py-2">Element</th>
              <th className="px-3 py-2">Raashi</th>
              <th className="px-3 py-2" title="The block of the Timings table to read when this figure is the answer; not a duration or a rank">Timings table block</th>
              {chart && <th className="px-3 py-2">Places</th>}
            </tr>
          </thead>
          <tbody>
            {rows.map((f) => {
              const places = matchedPlaces(f.id);
              const isMatch = places.length > 0;
              return (
                <tr
                  key={f.id}
                  className={`border-b border-black/5 last:border-0 dark:border-white/5 ${
                    isMatch ? "bg-[#4f46e5]/5 dark:bg-[#a5b4fc]/10" : ""
                  }`}
                >
                  <td className="px-3 py-2 text-black/50 dark:text-white/50">{f.id}</td>
                  <td className="px-3 py-2 text-[#4f46e5] dark:text-[#a5b4fc]">
                    <FigureGlyph pattern={f.pattern} />
                  </td>
                  <td className="px-3 py-2 font-medium">{f.sourceName}</td>
                  <td className={`px-3 py-2 text-xs ${GLOSS_STYLE[FIGURE_NAME_GLOSS[f.id].confidence]}`}>
                    {FIGURE_NAME_GLOSS[f.id].gloss}
                    {FIGURE_NAME_GLOSS[f.id].source === "owner" && (
                      <span className="ml-1 not-italic text-black/40 dark:text-white/40">(owner-confirmed)</span>
                    )}
                  </td>
                  <td className="px-3 py-2 font-mono text-xs">{f.pattern.join(" ")}</td>
                  <td className="px-3 py-2">{f.lord}</td>
                  <td className="px-3 py-2">{f.type}</td>
                  <td className="px-3 py-2">{f.nature}</td>
                  <td className="px-3 py-2">{f.auspiciousness}</td>
                  <td className="px-2 py-2 font-mono font-semibold">{auspiciousnessRank(f.id)}</td>
                  <td className="px-2 py-2 font-mono font-semibold">{NOTES_RANK[f.id]}</td>
                  <td className="px-3 py-2">{f.gender}</td>
                  <td className="px-3 py-2">{f.direction}</td>
                  <td className="px-3 py-2">{f.element}</td>
                  <td className="px-3 py-2">{f.raashi}</td>
                  <td className="px-3 py-2 font-mono">{f.timingNumber}</td>
                  {chart && (
                    <td className="px-3 py-2 font-mono text-xs text-[#4f46e5] dark:text-[#a5b4fc]">
                      {places.join(", ")}
                    </td>
                  )}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      </>
      )}
    </section>
  );
}
