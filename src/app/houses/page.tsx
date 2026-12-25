import { HOUSE_INTERPRETATIONS } from "@/lib/data/houses";
import Link from "next/link";
import FigureGlyph from "@/components/FigureGlyph";
import { plainCheatRows } from "@/lib/plain-wording";
import PageBlocks from "@/components/PageBlocks";
import { pageTitle, trikonaOf } from "@/lib/house-page-helpers";
import { FIGURES } from "@/lib/data/figures";
import { CHEAT_SHEET } from "@/lib/data/house-pages";
import { CLASSICAL_RULES } from "@/lib/data/house-rules";

const TONES: Record<string, string> = {
  "Dharma Trikona": "from-amber-400 to-orange-500",
  "Artha Trikona": "from-emerald-500 to-teal-600",
  "Kama Trikona": "from-rose-500 to-pink-600",
  "Moksha Trikona": "from-indigo-500 to-violet-600",
};

const PLAIN_THEME: Record<number, string> = Object.fromEntries(HOUSE_INTERPRETATIONS.map((x) => [x.id, x.primaryTheme]));
for (const [h, t] of [[13, "Confirms Houses 1, 5, 9"], [14, "Confirms Houses 2, 6, 10"], [15, "The judge: Houses 3, 7, 11"], [16, "Final outcome: Houses 4, 8, 12"]] as const) PLAIN_THEME[h] = t;

const CHEAT_BLOCKS = CHEAT_SHEET.map((b) =>
  b.kind === "table"
    ? { ...b, rows: plainCheatRows(b.rows) }
    : b.kind === "p"
      ? { ...b, text: "A one-page summary of all 16 houses: the figure each one belongs to, what it covers, the body part, which house confirms it and how it is read." }
      : b
);

export default function HousesIndex() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-semibold tracking-tight">Life Areas: the 16 Houses</h1>
        <p className="mt-1 max-w-prose text-sm text-black/60 dark:text-white/60">
          Each of the 16 houses stands for an area of life, such as money, family, health or career. Open a house to see what it covers, the questions people ask about it, and the readings for your chart.
        </p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 16 }, (_, i) => i + 1).map((h) => {
          const f = FIGURES.find((x) => x.id === h)!;
          const tri = trikonaOf(h);
          const n = CLASSICAL_RULES.filter((r) => r.house === h).length;
          return (
            <Link key={h} href={`/houses/${h}`} className="card group block transition hover:-translate-y-0.5 hover:shadow-md">
              <div className="flex items-center gap-3">
                <span className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${TONES[tri.name]} text-lg font-bold text-white shadow-md`}>{h}</span>
                <span className="text-indigo-600 dark:text-indigo-300">
                  <FigureGlyph pattern={f.pattern} />
                </span>
              </div>
              <p className="mt-3 text-sm font-semibold leading-snug text-black/85 dark:text-white/85">{PLAIN_THEME[h]}</p>
              <h2 className="mt-1 text-xs leading-snug text-black/50 group-hover:text-indigo-700 dark:text-white/50 dark:group-hover:text-indigo-300">{pageTitle(h)}</h2>
              <p className="mt-1 text-xs text-black/55 dark:text-white/55">
                {h >= 13 ? `Witness for Houses ${tri.houses.join(", ")}` : `${tri.name} -- ${n} readings for your chart`}
              </p>
            </Link>
          );
        })}
      </div>
      <details className="card">
        <summary className="section-title cursor-pointer">Quick cheat sheet: which house for which topic (tap to show or hide)</summary>
        <div className="mt-3">
          <PageBlocks blocks={CHEAT_BLOCKS} />
        </div>
      </details>
    </div>
  );
}
