"use client";

import Link from "next/link";
import { useState } from "react";
import FigureGlyph from "@/components/FigureGlyph";
import { HOUSE_FAMILIES, HOUSE_RECALL } from "@/lib/data/cheat-sheet-recall";
import { FIGURES } from "@/lib/data/figures";
import { CARD_STORIES } from "@/lib/data/house-stories";
import { HOUSE_INTERPRETATIONS } from "@/lib/data/houses";
import { trikonaOf } from "@/lib/house-page-helpers";

const TONES: Record<string, string> = {
  "Dharma Trikona": "from-amber-400 to-orange-500",
  "Artha Trikona": "from-emerald-500 to-teal-600",
  "Kama Trikona": "from-rose-500 to-pink-600",
  "Moksha Trikona": "from-indigo-500 to-violet-600",
};

const PLAIN_THEME: Record<number, string> = Object.fromEntries(HOUSE_INTERPRETATIONS.map((x) => [x.id, x.primaryTheme]));
for (const [h, t] of [[13, "Confirms Houses 1, 5, 9"], [14, "Confirms Houses 2, 6, 10"], [15, "The judge: Houses 3, 7, 11"], [16, "Final outcome: Houses 4, 8, 12"]] as const) PLAIN_THEME[h] = t;

function HouseTile({ h }: { h: number }) {
  const f = FIGURES.find((x) => x.id === h)!;
  const recall = HOUSE_RECALL[h - 1];
  return (
    <Link href={`/houses/${h}`} className="card group block !p-3 transition hover:-translate-y-0.5 hover:shadow-md">
      <div className="flex items-center justify-between gap-2">
        <span className={`inline-flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br ${TONES[trikonaOf(h).name]} text-base font-bold text-white shadow-md`}>{h}</span>
        <span className="text-indigo-600 dark:text-indigo-300">
          <FigureGlyph pattern={f.pattern} />
        </span>
      </div>
      <h2 className="mt-2 text-sm font-bold leading-snug text-indigo-700 dark:text-indigo-300">
        <span className="mr-1" aria-hidden>
          {CARD_STORIES[h - 1].picture}
        </span>
        {recall.hook}
      </h2>
      <p className="mt-1 text-xs leading-snug text-black/65 dark:text-white/65">{h >= 13 ? PLAIN_THEME[h] : recall.topics.slice(0, 4).join(", ")}</p>
    </Link>
  );
}

const tiles = (houses: number[]) => (
  <div className="grid grid-cols-2 gap-2 sm:gap-3 lg:grid-cols-4">
    {houses.map((h) => (
      <HouseTile key={h} h={h} />
    ))}
  </div>
);

/** The 16 houses, in their four families (each with its witness) or in number order. */
export default function HouseGrid() {
  const [byNumber, setByNumber] = useState(false);
  return (
    <div className="space-y-4">
      <div className="flex gap-2" role="group" aria-label="Order of the houses">
        {([["By family", false], ["By number", true]] as const).map(([label, value]) => (
          <button
            key={label}
            type="button"
            aria-pressed={byNumber === value}
            onClick={() => setByNumber(value)}
            className={`rounded-full px-3 py-1 text-sm ring-1 ring-black/10 dark:ring-white/15 ${byNumber === value ? "bg-indigo-600 text-white" : ""}`}
          >
            {label}
          </button>
        ))}
      </div>
      {byNumber
        ? tiles(HOUSE_RECALL.map((r) => r.house))
        : HOUSE_FAMILIES.map((f) => (
            <section key={f.name} className="space-y-2">
              <p className="text-sm font-semibold">
                {f.name} family: {f.idea}
                <span className="font-normal text-black/55 dark:text-white/55"> (Houses {f.houses.join(", ")}, checked by {f.witness})</span>
              </p>
              {tiles([...f.houses, f.witness])}
            </section>
          ))}
    </div>
  );
}
