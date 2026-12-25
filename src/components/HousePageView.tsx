"use client";
import HouseSheet from "@/components/HouseSheet";
import ListenButton from "@/components/ListenButton";
import Underlined from "@/components/Underlined";
import { CARD_STORIES } from "@/lib/data/house-stories";
import { EDUCATION_HOUSES, EDUCATION_NOTE, HOUSE_FAMILIES, HOUSE_RECALL } from "@/lib/data/cheat-sheet-recall";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import FigureGlyph from "@/components/FigureGlyph";
import NextCastEntry from "@/components/NextCastEntry";
import PageBlocks from "@/components/PageBlocks";
import { FIGURES } from "@/lib/data/figures";
import { HOUSE_INTERPRETATIONS } from "@/lib/data/houses";
import { CLASSICAL_RULE_TEXT, HOUSE_PAGES } from "@/lib/data/house-pages";
import { ALL_QUESTIONS, displayNo } from "@/lib/data/all-questions";
import { NOTES_RELATIONSHIPS } from "@/lib/data/notes-relationships";
import { NOTES_SCENARIOS } from "@/lib/data/notes-scenarios";
import type { ClassicalRule } from "@/lib/data/house-rules";
import type { FourIds } from "@/lib/engines/casting";
import { readRule, rulesForHouse, type Tone } from "@/lib/engines/house-rules";
import { buildPrashnaKundali } from "@/lib/engines/kundali";
import { unreadableReason } from "@/lib/engines/multi-cast";
import type { PrashnaChart } from "@/lib/types";
import { lookAlikes } from "@/lib/look-alikes";
import { LAST_CAST_KEY, pageTitle, trikonaOf } from "@/lib/house-page-helpers";

const TONE: Record<Tone, string> = {
  good: "border-emerald-500 bg-emerald-50 text-emerald-900 dark:bg-emerald-400/10 dark:text-emerald-200",
  mid: "border-amber-500 bg-amber-50 text-amber-900 dark:bg-amber-400/10 dark:text-amber-200",
  bad: "border-rose-500 bg-rose-50 text-rose-900 dark:bg-rose-400/10 dark:text-rose-200",
  info: "border-indigo-400 bg-indigo-50 text-indigo-900 dark:bg-indigo-400/10 dark:text-indigo-100",
};
function parseCast(s: string | null): FourIds | null {
  if (!s) return null;
  const n = s.split(",").map(Number);
  return n.length === 4 && n.every((x) => Number.isInteger(x) && x >= 1 && x <= 16) ? (n as FourIds) : null;
}

function HouseStory({ house }: { house: number }) {
  const [printing, setPrinting] = useState(false);
  const { about, tale, more, picture } = CARD_STORIES[house - 1];
  return (
    <section className="card space-y-3" data-testid="house-story">
      <p className="max-w-prose text-sm font-semibold">{about}</p>
      {EDUCATION_HOUSES.includes(house) && (
        <p className="max-w-prose text-xs font-medium text-amber-700 dark:text-amber-300" data-testid="education-note">
          Study aid: {EDUCATION_NOTE}
        </p>
      )}
      <details>
        <summary className="cursor-pointer text-sm font-semibold text-indigo-700 dark:text-indigo-300">
          <span aria-hidden>{picture} </span>Story for House {house}
        </summary>
        <div className="mt-3 max-w-prose space-y-2 text-sm">
          <ListenButton lines={[about, tale, more ?? ""]} />
          <p>
            <Underlined text={tale} />
          </p>
          {more && (
            <p>
              <Underlined text={more} />
            </p>
          )}
          <p className="text-xs text-black/55 dark:text-white/55">A memory aid, not text from the book.</p>
        </div>
      </details>
      <button type="button" className="btn-secondary" aria-expanded={printing} onClick={() => setPrinting((v) => !v)}>
        {printing ? "Close the printable page" : "Printable page"}
      </button>
      {printing && <HouseSheet houses={[house]} />}
    </section>
  );
}

/** The short answer about a house, before the story and the readings. */
function AtAGlance({ house }: { house: number }) {
  const r = HOUSE_RECALL[house - 1];
  const witness = HOUSE_FAMILIES.find((f) => f.houses.includes(house))?.witness;
  const others = lookAlikes(house);
  return (
    <section className="card space-y-2 text-sm" data-testid="at-a-glance">
      <h2 className="section-title">At a glance: {r.hook}</h2>
      <ul className="flex flex-wrap gap-1.5">
        {r.topics.map((t) => (
          <li key={t} className="rounded-full bg-indigo-50 px-3 py-1 text-indigo-900 dark:bg-white/10 dark:text-indigo-100">
            {t}
          </li>
        ))}
      </ul>
      <p>
        <span className="font-semibold">Body:</span> {r.body}
        {witness && (
          <>
            {" "}&middot; <span className="font-semibold">Confirmed by:</span> House {witness}
          </>
        )}
      </p>
      {r.dontMix && (
        <p className="font-medium text-amber-700 dark:text-amber-300">
          <span className="font-semibold">Don&apos;t mix up:</span> {r.dontMix}
        </p>
      )}
      {others.length > 0 && (
        <Link href={`/reference?tab=houses&study=real&house=${house}`} className="btn-secondary inline-block">
          Practise House {house} against {others.join(" and ")}
        </Link>
      )}
    </section>
  );
}

type Tab = "rules" | "about" | "questions" | "links";

const WITNESS_TOPIC: Record<number, string> = {
  13: "Confirms Houses 1, 5, 9",
  14: "Confirms Houses 2, 6, 10",
  15: "The judge: Houses 3, 7, 11",
  16: "The final outcome: Houses 4, 8, 12",
};

export default function HousePageView({ house }: { house: number }) {
  const [ids, setIds] = useState<FourIds>([2, 8, 4, 9]);
  const [editCast, setEditCast] = useState(false);
  const [allOpen, setAllOpen] = useState(false);
  const [tab, setTab] = useState<Tab>("about");
  const [query, setQuery] = useState("");
  const barTop = useStickyTop();
  useEffect(() => {
    const fromUrl = parseCast(new URLSearchParams(window.location.search).get("cast"));
    const stored = parseCast(window.localStorage.getItem(LAST_CAST_KEY));
    if (fromUrl ?? stored) setIds((fromUrl ?? stored)!);
    // Arriving from a cast means the answers are wanted, so they start open.
    if (fromUrl) {
      setAllOpen(true);
      if (house <= 12) setTab("rules");
    }
  }, [house]);
  const chart = useMemo(() => buildPrashnaKundali(ids).chart, [ids]);
  const banned = unreadableReason(ids);
  const page = HOUSE_PAGES[house];
  const sthir = FIGURES.find((f) => f.id === house)!;
  const tri = trikonaOf(house);
  const rules = rulesForHouse(house);
  const questions = ALL_QUESTIONS.filter((q) => q.house === house);
  const scenarios = NOTES_SCENARIOS.map((s, i) => ({ s, i })).filter(({ s }) => s.house === house);
  const relations = NOTES_RELATIONSHIPS.filter((r) => r.targetHouse === house);
  const castParam = ids.join(",");
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const matches = (text: string) => terms.every((t) => text.toLowerCase().includes(t));
  const shownRules = rules.filter((r) => matches(r.question));
  const shownQuestions = questions.filter((q) => matches(`${q.topic} ${q.question}`));
  const found = tab === "rules" ? shownRules.length : shownQuestions.length;
  const tabs: Array<[Tab, string]> = [
    ["about", "About this house"],
    ...(rules.length ? ([["rules", `Readings for your chart (${rules.length})`]] as Array<[Tab, string]>) : []),
    ["questions", `Common questions (${questions.length})`],
    ["links", `Situations & relatives (${scenarios.length + relations.length})`],
  ];

  return (
    <div className="space-y-6">
      <nav className="flex items-center justify-between text-sm">
        <Link href="/houses" className="font-semibold text-indigo-600 hover:underline dark:text-indigo-300">
          All houses
        </Link>
        <span className="flex gap-2">
          {house > 1 && (
            <Link href={`/houses/${house - 1}`} className="btn-secondary">
              House {house - 1}
            </Link>
          )}
          {house < 16 && (
            <Link href={`/houses/${house + 1}`} className="btn-secondary">
              House {house + 1}
            </Link>
          )}
        </span>
      </nav>

      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-700 via-violet-700 to-fuchsia-700 p-4 text-white shadow-xl shadow-indigo-900/20 sm:p-8">
        <div aria-hidden className="absolute -right-10 -top-10 h-48 w-48 rounded-full bg-amber-400/30 blur-3xl" />
        <div className="relative flex flex-wrap items-center gap-3 sm:gap-6">
          <div className="flex h-16 w-16 shrink-0 flex-col sm:h-24 sm:w-24 items-center justify-center rounded-2xl bg-white/15 ring-1 ring-white/25">
            <span className="text-xs font-semibold uppercase tracking-widest text-amber-200">House</span>
            <span className="font-display text-2xl font-semibold leading-none sm:text-4xl">{house}</span>
          </div>
          <div className="order-last min-w-0 basis-full sm:order-none sm:flex-1 sm:basis-0">
            <p className="text-sm font-semibold text-amber-200" data-testid="house-plain-topic">
              {HOUSE_INTERPRETATIONS.find((h) => h.id === house)?.primaryTheme ?? WITNESS_TOPIC[house]}
            </p>
            <h1 className="font-display text-base font-semibold tracking-tight sm:text-2xl">{pageTitle(house)}</h1>
            <p className="mt-2 hidden flex-wrap gap-2 text-xs font-semibold sm:flex">
              <span className="rounded-full bg-white/15 px-3 py-1">
                Its own figure: {sthir.sourceName} (#{sthir.id})
              </span>
              <span className="rounded-full bg-white/15 px-3 py-1">
                Group: {tri.name}, Houses {tri.houses.join(", ")}
              </span>
              <span className="rounded-full bg-white/15 px-3 py-1">
                {house >= 13 ? `Confirms Houses ${tri.houses.join(", ")}` : `Confirmed by House ${tri.witness}`}
              </span>
              <span className="rounded-full bg-white/15 px-3 py-1">Source: notes {page.section}</span>
            </p>
          </div>
          <div className="ml-auto rounded-2xl bg-white p-3 text-indigo-700 shadow-lg sm:ml-0">
            <FigureGlyph pattern={sthir.pattern} />
          </div>
        </div>
      </section>

      <AtAGlance house={house} />

      <HouseStory key={house} house={house} />

      <div style={{ top: barTop }} className="sticky z-20 flex items-center gap-1 rounded-2xl bg-white/95 p-1.5 shadow-sm ring-1 ring-black/5 backdrop-blur dark:bg-slate-900/95 dark:ring-white/10 print:static">
        <HouseArrow house={house - 1} label="Previous house">
          &lsaquo;
        </HouseArrow>
        <div className="grid min-w-0 flex-1 grid-cols-2 gap-1 sm:flex sm:flex-wrap">
          {tabs.map(([t, label]) => (
            <button
              key={t}
              type="button"
              aria-pressed={tab === t}
              onClick={() => setTab(t)}
              className={`rounded-xl px-2 py-1.5 text-xs font-semibold leading-tight transition sm:px-3 sm:py-2 sm:text-sm ${
                tab === t
                  ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-500/25"
                  : "text-black/60 hover:bg-indigo-50 hover:text-indigo-700 dark:text-white/60 dark:hover:bg-white/10 dark:hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
        <HouseArrow house={house + 1} label="Next house">
          &rsaquo;
        </HouseArrow>
      </div>

      {(tab === "rules" || tab === "questions") && (
        <div>
          <input
            type="search"
            aria-label="Search this house"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search these questions, e.g. marriage"
            className="w-full max-w-md rounded-lg border border-black/15 bg-transparent px-3 py-2 text-sm dark:border-white/15"
          />
          {terms.length > 0 && (
            <p className="mt-1 text-sm text-black/60 dark:text-white/60" role="status">
              {found === 0 ? "No question has that word. Try a shorter or simpler word." : `${found} question(s) match.`}
            </p>
          )}
        </div>
      )}

      {tab === "rules" && (
        <section className="space-y-4">
          <div className="card space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="section-title">The chart these readings use</h2>
                <p className="text-xs text-black/55 dark:text-white/55">
                  Each rule below is worked out on this chart. It is your last calculated cast, or the one passed from Ask a Question.
                </p>
              </div>
              <button type="button" className="btn-secondary" onClick={() => setEditCast((v) => !v)}>
                {editCast ? "Close" : "Change the cast"}
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {[3, 2, 1, 0].map((i) => (
                <span key={i} className="flex items-center gap-2 rounded-xl bg-indigo-50 px-3 py-1.5 text-sm ring-1 ring-indigo-100 dark:bg-white/5 dark:ring-white/10">
                  <FigureGlyph pattern={FIGURES.find((f) => f.id === ids[i])!.pattern} className="text-indigo-600 dark:text-indigo-300" />
                  Card {i + 1}: #{ids[i]} {FIGURES.find((f) => f.id === ids[i])!.sourceName}
                </span>
              ))}
            </div>
            {banned && <p className="rounded-lg bg-amber-50 px-3 py-2 text-sm text-amber-900 dark:bg-amber-400/10 dark:text-amber-200">{banned}</p>}
            {editCast && (
              <NextCastEntry
                initial={ids}
                buttonLabel="Use this cast"
                onAdd={(n) => {
                  setIds(n);
                  setEditCast(false);
                }}
              />
            )}
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <p className="text-sm text-black/60 dark:text-white/60">Tap a question to see its reading.</p>
            <button type="button" className="btn-secondary" onClick={() => setAllOpen((v) => !v)}>
              {allOpen ? "Close all" : "Open all"}
            </button>
          </div>
          {shownRules.map((r) => (
            <RuleCard key={r.key} rule={r} chart={chart} open={allOpen} />
          ))}
        </section>
      )}

      {tab === "about" && (
        <section className="space-y-4">
          {page.subsections.map((s, i) => (
            <Collapsible key={i} title={s.title} open={i < 2}>
              <PageBlocks blocks={s.blocks} />
            </Collapsible>
          ))}
        </section>
      )}

      {tab === "questions" && (
        <section className="card">
          <h2 className="section-title">Common questions about House {house} ({questions.length})</h2>
          <ol className="mt-3 divide-y divide-black/5 dark:divide-white/10">
            {shownQuestions.map((q) => (
              <li key={q.no} className="flex flex-wrap items-start gap-3 py-2.5">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-xs font-bold text-indigo-700 dark:bg-indigo-400/20 dark:text-indigo-200">{displayNo(q)}</span>
                <div className="min-w-0 flex-1 basis-3/4 sm:basis-0">
                  <p className="text-sm font-semibold">{q.topic}{q.extra && <span className="ml-2 rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-semibold uppercase text-amber-800 dark:bg-amber-400/20 dark:text-amber-200">Added, not from the book</span>}</p>
                  <p className="text-sm text-black/65 dark:text-white/65">{q.question}</p>
                  <p className="mt-0.5 text-xs text-indigo-700/80 dark:text-indigo-300/80">
                    {q.rule}
                    {q.note ? " -- guided procedure" : ""}
                  </p>
                </div>
                <Link href={`/new-prediction?q=${q.house}.${q.no}&cast=${castParam}`} className="btn-secondary shrink-0">
                  Ask this
                </Link>
              </li>
            ))}
          </ol>
        </section>
      )}

      {tab === "links" && (
        <section className="grid gap-4 lg:grid-cols-2">
          <div className="card">
            <h2 className="section-title">Scenarios starting in House {house}</h2>
            {scenarios.length === 0 && <p className="mt-2 text-sm text-black/55 dark:text-white/55">None in the notes&apos; scenario table (section 3.4).</p>}
            <ul className="mt-3 space-y-2">
              {scenarios.map(({ s, i }) => (
                <li key={i} className="flex items-start justify-between gap-3 rounded-xl bg-indigo-50/60 p-3 dark:bg-white/5">
                  <div>
                    <p className="text-sm font-semibold">{s.scenario}</p>
                    <p className="text-xs text-black/60 dark:text-white/60">
                      {s.rule} -- witness {s.witness}
                    </p>
                  </div>
                  <Link href={`/new-prediction?s=${i}&cast=${castParam}`} className="btn-secondary shrink-0">
                    Ask this
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div className="card">
            <h2 className="section-title">Relatives read in House {house}</h2>
            {relations.length === 0 && <p className="mt-2 text-sm text-black/55 dark:text-white/55">No relationship in the 124-row directory lands on this house.</p>}
            <ul className="mt-3 space-y-2">
              {relations.map((r) => (
                <li key={r.no} className="rounded-xl bg-violet-50/60 p-3 dark:bg-white/5">
                  <p className="text-sm font-semibold">{r.relation}</p>
                  <p className="text-xs text-black/60 dark:text-white/60">{r.steps}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}
    </div>
  );
}

/** The house before or after this one; a blank of the same size at either end. */
function HouseArrow({ house, label, children }: { house: number; label: string; children: React.ReactNode }) {
  const box = "flex h-9 w-8 shrink-0 items-center justify-center rounded-lg text-xl font-semibold";
  if (house < 1 || house > 16) return <span className={box} aria-hidden />;
  return (
    <Link href={`/houses/${house}`} aria-label={`${label}: House ${house}`} className={`${box} text-indigo-700 hover:bg-indigo-50 dark:text-indigo-300 dark:hover:bg-white/10`}>
      {children}
    </Link>
  );
}

/** How far down a sticky bar must sit so that it stays below the page header, where the header is sticky too. */
function useStickyTop(): number {
  const [top, setTop] = useState(0);
  useEffect(() => {
    const measure = () => {
      const header = document.querySelector("header");
      setTop(header && getComputedStyle(header).position === "sticky" ? header.offsetHeight : 0);
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  return top;
}

function Collapsible({ title, open: initial, children }: { title: string; open?: boolean; children: React.ReactNode }) {
  const [open, setOpen] = useState(Boolean(initial));
  return (
    <div className="card">
      <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="flex w-full items-center justify-between gap-3 text-left">
        <h2 className="section-title text-lg">{title}</h2>
        <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-indigo-50 text-indigo-700 dark:bg-white/10 dark:text-indigo-200">{open ? "−" : "+"}</span>
      </button>
      {open && <div className="mt-3">{children}</div>}
    </div>
  );
}

function RuleCard({ rule, chart, open }: { rule: ClassicalRule; chart: PrashnaChart; open: boolean }) {
  const [second, setSecond] = useState<FourIds | null>(null);
  const [gender, setGender] = useState<"FEMALE" | "MALE" | null>(null);
  const [showText, setShowText] = useState(false);
  const secondChart = useMemo(() => (second ? buildPrashnaKundali(second).chart : null), [second]);
  const r = readRule(rule, chart, { second: secondChart, gender: gender ?? undefined });
  const needsSecond = rule.parts?.some((p) => p.cast === 2);
  return (
    <details open={open} className="card" data-testid={`rule-${rule.key}`}>
      <summary className="flex cursor-pointer items-start gap-3">
        <span className="inline-flex h-9 min-w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 px-2 text-sm font-bold text-white shadow-md">Q{rule.no}</span>
        <h3 className="pt-1 font-semibold leading-snug">{rule.question}</h3>
      </summary>
      <div className="mt-3 space-y-3">
      {rule.custom === "SECOND_MARRIAGE" && (
        <div className="flex flex-wrap gap-2 text-xs">
          {([null, "FEMALE", "MALE"] as const).map((g) => (
            <button
              key={String(g)}
              type="button"
              aria-pressed={gender === g}
              onClick={() => setGender(g)}
              className={`rounded-lg border px-3 py-1 ${gender === g ? "border-indigo-600 bg-indigo-600 text-white" : "border-black/15 bg-white dark:border-white/15 dark:bg-white/5"}`}
            >
              {g === null ? "Both" : g === "FEMALE" ? "Woman asking" : "Man asking"}
            </button>
          ))}
        </div>
      )}
      {r.lines.length > 0 && (
        <ul className="space-y-1.5">
          {r.lines.map((l, i) => (
            <li key={i} className={`rounded-lg border-l-4 px-3 py-2 text-sm font-medium ${TONE[l.tone]}`}>
              {l.text}
            </li>
          ))}
        </ul>
      )}
      {r.working.length > 0 && (
        <ul className="space-y-0.5 text-xs text-black/55 dark:text-white/55">
          {r.working.map((w, i) => (
            <li key={i}>{w}</li>
          ))}
        </ul>
      )}
      {needsSecond && (
        <div className="rounded-xl bg-violet-50/70 p-3 dark:bg-white/5">
          <p className="text-xs font-semibold text-violet-800 dark:text-violet-200">
            {second ? "Second chart recorded." : "The notes ask for a new chart for the second part. Cast again and record it here."}
          </p>
          <div className="mt-2">
            <NextCastEntry initial={second ?? [1, 2, 3, 5]} buttonLabel={second ? "Replace the second chart" : "Record the second chart"} onAdd={setSecond} />
          </div>
        </div>
      )}
      <footer className="flex flex-wrap items-center gap-2 text-xs">
        <button type="button" onClick={() => setShowText((v) => !v)} className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 font-semibold text-indigo-700 ring-1 ring-indigo-100 hover:bg-indigo-100 dark:bg-indigo-400/10 dark:text-indigo-200 dark:ring-indigo-400/20">
          {showText ? "Hide the original notes" : "Show the original notes"}
        </button>
        <span className="rounded-full bg-amber-50 px-3 py-1 font-medium text-amber-900 ring-1 ring-amber-200 dark:bg-amber-400/10 dark:text-amber-200 dark:ring-amber-400/20">
          Checked against the Final book (p. {rule.book.join(", ")}): {rule.check}
        </span>
      </footer>
      {showText && (
        <blockquote className="space-y-1 border-l-4 border-indigo-200 pl-3 text-sm text-black/70 dark:border-indigo-400/40 dark:text-white/70">
          {CLASSICAL_RULE_TEXT[rule.key].map((t, i) => (
            <p key={i}>{t}</p>
          ))}
        </blockquote>
      )}
      </div>
    </details>
  );
}
