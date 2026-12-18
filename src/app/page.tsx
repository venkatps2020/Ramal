import Link from "next/link";

const STEPS = [
  {
    n: 1,
    title: "Cast the four figures",
    text: "Use 16 cards, one throw of the dice, four numbers, sixteen numbers or circle counts. The app builds all 16 places.",
    tone: "from-amber-400 to-orange-500",
  },
  {
    n: 2,
    title: "Choose the question",
    text: "Pick from 800 standard questions, 102 scenarios and 124 relationships, or search by keyword.",
    tone: "from-indigo-500 to-violet-600",
  },
  {
    n: 3,
    title: "Read the answer",
    text: "Yes or No with Sthan Bali, witness grades, timing, Prastar answers and the full working behind each step.",
    tone: "from-emerald-500 to-teal-600",
  },
];

const REFERENCE = [
  { title: "Sthir Kundali", text: "The 16 fixed figures with lord, sign, element and direction." },
  { title: "Houses", text: "A page per house: meanings, techniques and classical rules on your chart.", href: "/houses" },
  { title: "Timings", text: "Timing tables for every figure and place." },
  { title: "Quick methods", text: "One figure, a 16-question chart, a number grid or four yantras.", href: "/quick-methods" },
];

export default function Home() {
  return (
    <div className="space-y-10">
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700 via-violet-700 to-fuchsia-700 px-6 py-10 text-white shadow-xl shadow-indigo-900/20 sm:px-10">
        <div aria-hidden className="absolute -right-16 -top-16 h-64 w-64 rounded-full bg-amber-400/30 blur-3xl" />
        <div aria-hidden className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-fuchsia-400/30 blur-3xl" />
        <div className="relative max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-amber-200">Ramal Shastra</p>
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight sm:text-5xl">Ramal Astrology</h1>
          <p className="mt-4 text-base text-white/85">
            Cast four figures, ask a question, and get a clear Yes or No with every step of the working shown: the
            16-place Prashna Kundali, Sthan Bali, the Agam / Nirgam judgement and the timing.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/new-prediction"
              className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-indigo-700 shadow-lg transition hover:bg-amber-50"
            >
              Get started
            </Link>
            <Link
              href="/reference"
              className="rounded-xl border border-white/40 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Look up figures and houses
            </Link>
          </div>
        </div>
      </section>

      <section>
        <h2 className="section-title">How it works</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {STEPS.map((s) => (
            <div key={s.n} className="card">
              <span className={`inline-flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br ${s.tone} text-base font-bold text-white shadow-md`}>
                {s.n}
              </span>
              <h3 className="mt-3 font-semibold">{s.title}</h3>
              <p className="mt-1 text-sm text-black/60 dark:text-white/60">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-end justify-between">
          <h2 className="section-title">Reference</h2>
          <Link href="/reference" className="text-sm font-semibold text-indigo-600 hover:underline dark:text-indigo-300">
            View all
          </Link>
        </div>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {REFERENCE.map((r) => (
            <Link key={r.title} href={"href" in r && r.href ? r.href : "/reference"} className="card block transition hover:-translate-y-0.5 hover:shadow-md">
              <h3 className="font-semibold text-indigo-700 dark:text-indigo-300">{r.title}</h3>
              <p className="mt-1 text-sm text-black/60 dark:text-white/60">{r.text}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
