import Link from "next/link";
import BackupPanel from "@/components/BackupPanel";
import DailyCard from "@/components/DailyCard";

const STEPS = [
  { n: 1, title: "Pick your question", text: "Type what you want to know, or browse by area of life such as money, health, marriage or career.", tone: "from-amber-400 to-orange-500" },
  { n: 2, title: "Draw four figures", text: "Keep your question in mind and draw four figures with cards, dice or numbers. Or let the app draw them for you.", tone: "from-indigo-500 to-violet-600" },
  { n: 3, title: "Read the answer", text: "You get a Yes or No in plain words, how strong it is, a time estimate where possible, and the working if you want to see it.", tone: "from-emerald-500 to-teal-600" },
];

const TASKS = [
  { title: "Ask a question", text: "Get a full answer to any question about your life.", href: "/new-prediction", cta: "Start here" },
  { title: "Quick answers", text: "Short answers: one figure, a number grid, the 31 classic questions, or how your coming year will go.", href: "/quick-methods", cta: "Try it" },
  { title: "Explore life areas", text: "What each of the 16 houses means: family, money, health, work and more.", href: "/houses", cta: "Browse" },
  { title: "Learn and look up", text: "A beginner's guide, the 16 figures and the timing tables.", href: "/guide", cta: "Open" },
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
            Ask a question, draw four figures, and get a clear Yes or No explained in plain words. No astrology
            knowledge is needed: every step is explained, and you can open the full working whenever you like.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/new-prediction"
              className="rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-indigo-700 shadow-lg transition hover:bg-amber-50"
            >
              Ask a question
            </Link>
            <Link
              href="/guide"
              className="rounded-xl border border-white/40 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              New here? Read the guide
            </Link>
          </div>
        </div>
      </section>

      <DailyCard />

      <section>
        <h2 className="section-title">What would you like to do?</h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {TASKS.map((t) => (
            <Link key={t.title} href={t.href} className="card block transition hover:-translate-y-0.5 hover:shadow-md">
              <h3 className="font-semibold text-indigo-700 dark:text-indigo-300">{t.title}</h3>
              <p className="mt-1 text-sm text-black/60 dark:text-white/60">{t.text}</p>
              <span className="mt-3 inline-block text-xs font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-300">{t.cta} &rarr;</span>
            </Link>
          ))}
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

      <BackupPanel />
    </div>
  );
}
