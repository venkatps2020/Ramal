"use client";

import Link from "next/link";
import { useState } from "react";
import { MixGroupCard } from "@/components/DontMixUp";
import { HOUSE_RECALL } from "@/lib/data/cheat-sheet-recall";
import { findHouses } from "@/lib/house-finder";

/** Type a question and see which houses similar wordings are filed under. */
export default function HouseFinderPanel({ linkHouses }: { linkHouses?: boolean }) {
  const [question, setQuestion] = useState("");
  const asked = question.trim() !== "";
  const { houses, groups, unknown } = findHouses(question);
  return (
    <div className="space-y-3" data-testid="house-finder">
      <label className="block text-sm font-semibold">
        Which house for my question?
        <input
          type="search"
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
          placeholder="e.g. Will this marriage alliance go through?"
          className="mt-1 block w-full max-w-xl rounded-lg border border-black/15 bg-transparent px-3 py-2 text-base font-normal dark:border-white/15"
        />
      </label>
      <p className="text-xs text-black/55 dark:text-white/55">
        Suggestions come from matching words with the app&apos;s questions and topics. Check how to choose before reading.
      </p>
      {asked && houses.length === 0 && (
        <p className="text-sm" role="status">
          Nothing matches those words. Try simpler words for the matter, such as job, loan or marriage.
        </p>
      )}
      {asked && houses.length > 0 && (
        <>
          {unknown.length > 0 && <p className="text-xs text-black/55 dark:text-white/55">Not found anywhere, so ignored: {unknown.join(", ")}.</p>}
          <ol className="space-y-2" aria-label="Likely houses">
            {houses.map((h, i) => (
              <li key={h.house} className="rounded-xl p-3 ring-1 ring-black/10 dark:ring-white/15">
                <p className="text-base font-bold text-indigo-700 dark:text-indigo-300">
                  House {h.house}: {HOUSE_RECALL[h.house - 1].hook}
                  {i === 0 && <span className="ml-2 text-xs font-normal text-black/55 dark:text-white/55">closest match</span>}
                </p>
                {linkHouses && (
                  <Link href={`/houses/${h.house}`} className="text-sm font-semibold text-indigo-700 underline dark:text-indigo-300">
                    Open House {h.house}
                  </Link>
                )}
                {h.samples.length > 0 && (
                  <ul className="mt-1 list-disc space-y-0.5 pl-5 text-sm">
                    {h.samples.map((s) => (
                      <li key={s}>{s}</li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ol>
          {groups.length > 0 && <h3 className="text-sm font-semibold">How to choose</h3>}
          {groups.map((g, i) => (
            <MixGroupCard key={`${g.name}-${i}`} group={g} open={i === 0} />
          ))}
        </>
      )}
    </div>
  );
}
