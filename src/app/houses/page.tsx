import Link from "next/link";
import FigureGlyph from "@/components/FigureGlyph";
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

export default function HousesIndex() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-semibold tracking-tight">The 16 Houses</h1>
        <p className="mt-1 max-w-prose text-sm text-black/60 dark:text-white/60">
          One page per house, from the notes: what the house governs, its figure, its special techniques, its classical rules worked out on
          your chart, and its 50 standard questions.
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
              <h2 className="mt-3 text-sm font-semibold leading-snug group-hover:text-indigo-700 dark:group-hover:text-indigo-300">{pageTitle(h)}</h2>
              <p className="mt-1 text-xs text-black/55 dark:text-white/55">
                {h >= 13 ? `Witness for Houses ${tri.houses.join(", ")}` : `${tri.name} -- ${n} classical rules`}
              </p>
            </Link>
          );
        })}
      </div>
      <section className="card">
        <h2 className="section-title">Quick-scan cheat sheet (notes section 3.5)</h2>
        <div className="mt-3">
          <PageBlocks blocks={CHEAT_SHEET} />
        </div>
      </section>
    </div>
  );
}
