import { FIGURES } from "@/lib/data/figures";
import { patternsEqual } from "@/lib/engines/figure";
import FigureGlyph from "@/components/FigureGlyph";
import type { PrashnaChart } from "@/lib/types";

// Traditional Ramal Stihir Kundali layout (matches the PDF/PPT source
// material's own presentation, e.g. "1 to 16 - updated 18.1.24.pptx" slide
// 21): read right-to-left, tapering from 8 places wide down to a 2x2 block
// (14, 13 on top; 16, 15 below). Places within each row/division are
// grouped exactly as the source groups them:
//   Places 1-4   -- Umhat division
//   Places 5-8   -- Binhat division
//   Places 9-12  -- Mudbalidat division
//   Places 13-16 -- Jaydat/Jawaydat division
const ROW1 = [8, 7, 6, 5, 4, 3, 2, 1];
const ROW2 = [12, 11, 10, 9];
const ROW3_TOP = [14, 13];
const ROW3_BOTTOM = [16, 15];

/** Glyph colour by the figure's element (Sthir Kundali attribute). */
export const ELEMENT_COLOUR: Record<string, string> = {
  Fire: "text-orange-600 dark:text-orange-400",
  Air: "text-sky-600 dark:text-sky-400",
  Water: "text-indigo-600 dark:text-indigo-300",
  Earth: "text-emerald-600 dark:text-emerald-400",
};
/** Background tint by division: 1-4 Umhat, 5-8 Binhat, 9-12 Mudbalidat, 13-16 Jaydat / Jawaydat. */
function divisionTint(place: number): string {
  if (place <= 4) return "bg-indigo-50/70 dark:bg-indigo-400/[0.07]";
  if (place <= 8) return "bg-violet-50/70 dark:bg-violet-400/[0.07]";
  if (place <= 12) return "bg-amber-50/70 dark:bg-amber-400/[0.06]";
  return "bg-emerald-50/70 dark:bg-emerald-400/[0.06]";
}
function Cell({ place, chart }: { place: number; chart: PrashnaChart }) {
  const pattern = chart[place];
  const match = FIGURES.find((f) => patternsEqual(f.pattern, pattern));
  return (
    <div className={`flex flex-col items-center justify-center gap-1 px-2 py-3 text-center ${divisionTint(place)}`}>
      <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1.5 font-mono text-[11px] font-bold text-indigo-700 shadow-sm ring-1 ring-black/5 dark:bg-white/10 dark:text-indigo-200">
        {place}
      </span>
      <FigureGlyph pattern={pattern} className={match ? ELEMENT_COLOUR[match.element] ?? "" : ""} />
      <span className="text-[11px] font-medium leading-tight text-black/70 dark:text-white/70">{match?.sourceName ?? "?"}</span>
    </div>
  );
}
function DivisionLabel({ children }: { children: React.ReactNode }) {
  return (
    <p className="px-2 py-1.5 text-center text-[10px] uppercase tracking-wide text-black/40 dark:text-white/40">
      {children}
    </p>
  );
}

export default function PrashnaKundaliChart({ chart }: { chart: PrashnaChart }) {
  return (
    <div className="overflow-x-auto rounded-2xl border border-black/10 bg-white shadow-sm dark:border-white/10 dark:bg-white/[0.03]">
      <div className="min-w-[640px]">
        <div className="grid grid-cols-8 divide-x divide-black/10 border-b border-black/10 dark:divide-white/10 dark:border-white/10">
          {ROW1.map((p) => (
            <Cell key={p} place={p} chart={chart} />
          ))}
        </div>
        <div className="grid grid-cols-2 divide-x divide-black/10 border-b border-black/10 dark:divide-white/10 dark:border-white/10">
          <DivisionLabel>Places 5-8 -- Binhat division</DivisionLabel>
          <DivisionLabel>Places 1-4 -- Umhat division</DivisionLabel>
        </div>

        <div className="grid grid-cols-4 divide-x divide-black/10 border-b border-black/10 dark:divide-white/10 dark:border-white/10">
          {ROW2.map((p) => (
            <Cell key={p} place={p} chart={chart} />
          ))}
        </div>
        <div className="border-b border-black/10 dark:border-white/10">
          <DivisionLabel>Places 9-12 -- Mudbalidat division</DivisionLabel>
        </div>

        <div className="grid grid-cols-2 divide-x divide-black/10 border-b border-black/10 dark:divide-white/10 dark:border-white/10">
          {ROW3_TOP.map((p) => (
            <Cell key={p} place={p} chart={chart} />
          ))}
        </div>
        <div className="flex justify-center">
          <div className="grid w-1/2 grid-cols-2 divide-x divide-black/10 dark:divide-white/10">
            {ROW3_BOTTOM.map((p) => (
              <Cell key={p} place={p} chart={chart} />
            ))}
          </div>
        </div>
        <DivisionLabel>Places 13-16 -- Jaydat / Jawaydat division</DivisionLabel>
        <div className="flex flex-wrap justify-center gap-3 border-t border-black/10 px-3 py-2 text-[11px] text-black/55 dark:border-white/10 dark:text-white/55">
          {Object.entries(ELEMENT_COLOUR).map(([el, cls]) => (
            <span key={el} className="flex items-center gap-1.5">
              <span className={`h-2.5 w-2.5 rounded-full bg-current ${cls}`} />
              {el}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
