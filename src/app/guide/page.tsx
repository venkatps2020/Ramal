"use client";
import { useEffect, useState } from "react";
import GuideReferenceSwitch from "@/components/layout/GuideReferenceSwitch";
import FigureGlyph from "@/components/FigureGlyph";
import PageBlocks from "@/components/PageBlocks";
import { GUIDE } from "@/lib/data/practitioner-guide";
import { liftPlanetSummary, plainRemedyTitle, tidyRemedyItems } from "@/lib/plain-wording";
import { figuresOfPlanet } from "@/lib/remedies";

type Tab = "guide" | "remedies" | "rituals";
const TABS: Array<[Tab, string, string]> = [
  ["guide", "How to give a reading", "Preparation, ethics, what you need, and the mantras"],
  ["remedies", "Remedies by planet", "What each of the nine planets stands for, and what to do to improve it"],
  ["rituals", "Special rituals", "Seven remedies for festivals, the home and the moon"],
];
const PLANET_TONE: Record<string, string> = {
  Sun: "from-amber-400 to-orange-500",
  Moon: "from-slate-300 to-sky-400",
  Mars: "from-rose-500 to-red-600",
  Jupiter: "from-yellow-400 to-amber-500",
  Mercury: "from-emerald-400 to-green-600",
  Venus: "from-pink-400 to-fuchsia-500",
  Saturn: "from-indigo-600 to-slate-700",
  Rahu: "from-violet-600 to-indigo-800",
  Ketu: "from-stone-500 to-stone-700",
};

export default function GuidePage() {
  const [tab, setTab] = useState<Tab>("guide");
  const [planet, setPlanet] = useState("Sun");
  const [open, setOpen] = useState<number | null>(0);
  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const t = q.get("tab");
    if (t === "remedies" || t === "rituals" || t === "guide") setTab(t);
    const p = q.get("planet");
    if (p && GUIDE.planets.some((x) => x.planet === p)) setPlanet(p);
  }, []);
  const pr = GUIDE.planets.find((p) => p.planet === planet)!;
  const lifted = liftPlanetSummary(pr.planet, pr.categories);
  return (
    <div className="space-y-6">
      <GuideReferenceSwitch current="guide" />
      <div>
        <h1 className="font-display text-3xl font-semibold tracking-tight">Beginner&apos;s guide & remedies</h1>
        <p className="mt-1 max-w-prose text-sm text-black/60 dark:text-white/60">
          How to prepare and cast with care, and the remedies suggested after a reading. Start with the practitioner guide if you are new. Remedies are
          suggestions only; they do not change the answer.
        </p>
      </div>
      <div className="grid gap-2 sm:grid-cols-3">
        {TABS.map(([t, label, sub]) => (
          <button
            key={t}
            type="button"
            aria-pressed={tab === t}
            onClick={() => setTab(t)}
            className={`rounded-2xl p-3 text-left ring-1 transition ${tab === t ? "bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md ring-indigo-600" : "bg-white ring-black/10 hover:ring-indigo-300 dark:bg-white/5 dark:ring-white/10"}`}
          >
            <span className="block text-sm font-semibold">{label}</span>
            <span className={`mt-0.5 block text-xs ${tab === t ? "text-white/80" : "text-black/55 dark:text-white/55"}`}>{sub}</span>
          </button>
        ))}
      </div>

      {tab === "guide" && (
        <div className="space-y-3">
          {GUIDE.guide.map((s, i) => (
            <div key={i} className="card">
              <button type="button" aria-expanded={open === i} onClick={() => setOpen(open === i ? null : i)} className="flex w-full items-center justify-between gap-3 text-left">
                <h2 className="section-title text-lg">{s.title}</h2>
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-indigo-50 text-indigo-700 dark:bg-white/10 dark:text-indigo-200">{open === i ? "−" : "+"}</span>
              </button>
              {open === i && (
                <div className="mt-3">
                  <PageBlocks blocks={s.blocks} />
                </div>
              )}
            </div>
          ))}
        </div>
      )}

      {tab === "remedies" && (
        <div className="space-y-4">
          <div className="card space-y-2">
            <p className="text-sm text-black/75 dark:text-white/75">
              Each planet rules some of the 16 figures. When a figure shows up in a reading, you can use the planet&apos;s remedies to ease a weak result or to strengthen a good one.
              Pick a planet below. The notes say remedies work through sincere faith and steady intention, so do them with devotion.
            </p>
            <details>
              <summary className="cursor-pointer text-xs font-semibold text-indigo-700 dark:text-indigo-300">Read the notes&apos; full introduction and golden principles</summary>
              <div className="mt-3">
                <PageBlocks blocks={GUIDE.remedyIntro} />
              </div>
            </details>
          </div>
          <div className="flex flex-wrap gap-2">
            {GUIDE.planets.map((p) => (
              <button
                key={p.planet}
                type="button"
                aria-pressed={planet === p.planet}
                onClick={() => setPlanet(p.planet)}
                className={`rounded-full px-4 py-1.5 text-sm font-semibold ring-1 transition ${planet === p.planet ? `bg-gradient-to-r ${PLANET_TONE[p.planet]} text-white ring-transparent shadow` : "bg-white ring-black/10 hover:ring-indigo-300 dark:bg-white/5 dark:ring-white/10"}`}
              >
                {p.planet}
              </button>
            ))}
          </div>
          <section className="card space-y-4" data-testid="planet-remedies">
            <div className="flex flex-wrap items-center gap-4">
              <span className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-br ${PLANET_TONE[pr.planet]} text-lg font-bold text-white shadow-md`}>{pr.planet.slice(0, 2)}</span>
              <div className="min-w-0 flex-1">
                <h2 className="section-title">{pr.name}</h2>
                <p className="mt-0.5 flex flex-wrap gap-2 text-xs">
                  {figuresOfPlanet(pr.planet).map((f) => (
                    <span key={f.id} className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-2.5 py-1 font-semibold text-indigo-800 dark:bg-white/10 dark:text-indigo-100">
                      <FigureGlyph pattern={f.pattern} /> #{f.id} {f.sourceName}
                    </span>
                  ))}
                </p>
              </div>
            </div>
            <p className="rounded-xl bg-emerald-50 p-3 text-sm text-emerald-900 ring-1 ring-emerald-100 dark:bg-emerald-400/10 dark:text-emerald-100 dark:ring-emerald-400/20">
              <span className="font-semibold">When to use these remedies:</span> {pr.helps}
            </p>
            <div>
              <h3 className="field-label">What this planet stands for</h3>
              <ul className="mt-1.5 space-y-1 text-sm text-black/75 dark:text-white/75">
                {[...lifted.summary, ...pr.significations].map((s, i) => (
                  <li key={i}>{s.charAt(0).toUpperCase() + s.slice(1)}{/[.!?]$/.test(s) ? "" : "."}</li>
                ))}
              </ul>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              {lifted.categories.map((c) => (
                <div key={c.title} className="rounded-xl bg-white p-3 ring-1 ring-black/10 dark:bg-white/[0.03] dark:ring-white/10">
                  <h3 className="text-sm font-semibold text-indigo-700 dark:text-indigo-300">{plainRemedyTitle(c.title)}</h3>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm text-black/75 dark:text-white/75">
                    {tidyRemedyItems(c.items).map((it, i) => (
                      <li key={i}>{it}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="text-xs text-black/50 dark:text-white/50">Source: notes 4.1. The figures shown are the ones this planet rules in the fixed chart (Final book p. 97).</p>
          </section>
        </div>
      )}

      {tab === "rituals" && (
        <div className="card">
          <div className="mb-4 rounded-xl bg-indigo-50/70 p-4 ring-1 ring-indigo-100 dark:bg-indigo-400/10 dark:ring-indigo-400/20">
            <p className="text-sm font-semibold">What these seven rituals are for</p>
            <ul className="mt-1 grid gap-x-6 gap-y-0.5 text-sm text-black/75 dark:text-white/75 sm:grid-cols-2">
              <li>Wealth, on festival days (green coconut)</li>
              <li>Clearing debt and warding off the evil eye</li>
              <li>Finding a lost item (betel nut)</li>
              <li>Six quick household remedies: money, clients, health, harmony</li>
              <li>Prosperity on Dhanteras morning</li>
              <li>Gemstone timing and charity linked to Rahu and the number 4</li>
              <li>The full-moon night of Kojagiri: wealth, relationships, cleansing gems</li>
            </ul>
          </div>
          <PageBlocks blocks={GUIDE.rituals} />
        </div>
      )}
    </div>
  );
}
