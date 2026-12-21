"use client";
import { useEffect, useState } from "react";
import FigurePicker from "@/components/FigurePicker";
import { FIGURES } from "@/lib/data/figures";
import { QUICK } from "@/lib/data/quick-methods";
import ChooseQuestionTab from "@/components/quick/ChooseQuestionTab";
import AnnualTakrarTab from "@/components/quick/AnnualTakrarTab";
import Answers31Tab from "@/components/quick/Answers31Tab";
import { SEX_CAUTION } from "@/lib/data/house-rules";
import { SHODASHI_SWAP_NOTE, firstFigure, numberGrid, shodashi, shodashiQuestions, yantraReading } from "@/lib/engines/quick-methods";

type Tab = "first" | "shodashi" | "grid" | "yantra" | "annual" | "answers31" | "choose";
const TABS: Array<[Tab, string, string]> = [
  ["first", "First figure", "Read one figure alone (Shakunavali, Prashnavali and Chakravali)"],
  ["shodashi", "16-question chart", "Ramal Shodashi: pick a question, draw a figure"],
  ["answers31", "31 questions", "Classic answers for your cast (Ramal Jyotish Sangraha)"],
  ["annual", "Annual forecast", "Iterative Takrar: how any coming year will unfold"],
  ["choose", "Choose the question", "800 questions, 102 scenarios, 124 relationships, or search"],
  ["grid", "Number grid", "Touch two numbers from 1 to 5"],
  ["yantra", "Four yantras", "Touch one number in each magic square"],
];
const figName = (id: number) => FIGURES.find((f) => f.id === id)!.sourceName;

function Answer({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 p-[1.5px] shadow-md" data-testid="quick-answer">
      <div className="rounded-[calc(1rem-1px)] bg-white p-4 dark:bg-[#17172a]">
        <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-300">{title}</p>
        <div className="mt-1 space-y-2">{children}</div>
      </div>
    </div>
  );
}

export default function QuickMethodsPage() {
  const [tab, setTab] = useState<Tab>("first");
  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-display text-3xl font-semibold tracking-tight">Quick methods</h1>
        <p className="mt-1 max-w-prose text-sm text-black/60 dark:text-white/60">
          Short answers without a full reading: single figures, number methods, the annual Takrar forecast and the 31 classic questions. For a full
          reading use New Prediction.
        </p>
      </div>
      <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-7">
        {TABS.map(([t, label, sub]) => (
          <button
            key={t}
            type="button"
            aria-pressed={tab === t}
            onClick={() => setTab(t)}
            className={`rounded-2xl p-3 text-left ring-1 transition ${
              tab === t ? "bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md ring-indigo-600" : "bg-white ring-black/10 hover:ring-indigo-300 dark:bg-white/5 dark:ring-white/10"
            }`}
          >
            <span className="block text-sm font-semibold">{label}</span>
            <span className={`mt-0.5 block text-xs ${tab === t ? "text-white/80" : "text-black/55 dark:text-white/55"}`}>{sub}</span>
          </button>
        ))}
      </div>
      {tab === "first" && <FirstFigureTab />}
      {tab === "shodashi" && <ShodashiTab />}
      {tab === "grid" && <GridTab />}
      {tab === "yantra" && <YantraTab />}
      {tab === "annual" && <AnnualTakrarTab />}
      {tab === "answers31" && <Answers31Tab />}
      {tab === "choose" && <ChooseQuestionTab />}
    </div>
  );
}

function FirstFigureTab() {
  const [id, setId] = useState<number | null>(null);
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => setNow(new Date()), []);
  const r = id && now ? firstFigure(id, now) : null;
  return (
    <section className="card space-y-4">
      <p className="text-sm text-black/65 dark:text-white/65">Cast just one figure (dice, a card or four numbers) while thinking of the question, and choose it here.</p>
      <FigurePicker value={id} onChange={setId} />
      {r && (
        <>
          <Answer title={`${figName(r.id)} as the first figure`}>
            <p className="text-base font-semibold">{r.takeaway}</p>
          </Answer>
          <div className="grid gap-4 md:grid-cols-2">
            <div className="rounded-xl bg-indigo-50/70 p-4 ring-1 ring-indigo-100 dark:bg-white/5 dark:ring-white/10">
              <h3 className="field-label">Shakunavali</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                {r.shakunavali.map((l, i) => (
                  <li key={i}>{l}</li>
                ))}
              </ul>
            </div>
            <div className="rounded-xl bg-violet-50/70 p-4 ring-1 ring-violet-100 dark:bg-white/5 dark:ring-white/10">
              <h3 className="field-label">Prashnavali</h3>
              <ul className="mt-2 list-disc space-y-1 pl-5 text-sm">
                {r.prashnavali.map((l, i) => (
                  <li key={i}>{l}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="rounded-xl bg-amber-50/80 p-4 ring-1 ring-amber-200 dark:bg-amber-400/10 dark:ring-amber-400/20">
            <h3 className="field-label">Chakravali: ruling planet {r.lord}</h3>
            <p className="mt-1 text-sm">{r.planetText}</p>
            <p className="mt-2 text-sm font-semibold">{r.timing}</p>
            <p className="mt-1 text-sm">
              Today is {r.today}.{" "}
              {r.todayIsLordDay ? `It is ${r.lord}'s own day: positive results multiply and negative effects diminish.` : `${r.lord}'s strength also depends on its current transit (check an ephemeris).`}
            </p>
            {r.lordNote && <p className="mt-2 text-xs text-black/55 dark:text-white/55">{r.lordNote}</p>}
          </div>
          <p className="text-xs text-black/55 dark:text-white/55">
            When the two systems differ: {(QUICK.conflictRule.split("Differ:")[1] ?? "").split("Worked Example:")[0].trim()} (notes 11.9)
          </p>
        </>
      )}
    </section>
  );
}

function ShodashiTab() {
  const [row, setRow] = useState<number | null>(null);
  const [id, setId] = useState<number | null>(null);
  const qs = shodashiQuestions();
  const r = row && id ? shodashi(row, id) : null;
  return (
    <section className="card space-y-4">
      <div>
        <p className="field-label">1. Choose the question</p>
        <div className="mt-2 grid gap-2 sm:grid-cols-2">
          {qs.map((q) => (
            <button
              key={q.row}
              type="button"
              aria-pressed={row === q.row}
              onClick={() => setRow(q.row)}
              className={`flex items-start gap-2 rounded-xl p-2.5 text-left text-sm ring-1 transition ${
                row === q.row ? "bg-indigo-600 text-white ring-indigo-600" : "bg-white ring-black/10 hover:ring-indigo-300 dark:bg-white/5 dark:ring-white/10"
              }`}
            >
              <span className={`inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${row === q.row ? "bg-white/20" : "bg-indigo-100 text-indigo-700 dark:bg-indigo-400/20 dark:text-indigo-200"}`}>{q.row}</span>
              {q.text}
            </button>
          ))}
        </div>
      </div>
      <FigurePicker value={id} onChange={setId} label="2. Draw one figure" />
      {r && (
        <Answer title={`Vowel "${r.vowelLabel}"`}>
          {row === 12 && <p className="text-xs text-black/50 dark:text-white/50">{SEX_CAUTION}</p>}
          <p className="text-base font-semibold">{r.answer}</p>
          <p className="text-xs text-black/55 dark:text-white/55">{r.working}</p>
        </Answer>
      )}
      <p className="text-xs text-black/50 dark:text-white/50">Source: Ramal Shodashi question chart and vowel answer tables (Trifala Ramal workbook). {SHODASHI_SWAP_NOTE}</p>
    </section>
  );
}

function GridTab() {
  const [a, setA] = useState<number | null>(null);
  const [b, setB] = useState<number | null>(null);
  const r = a && b ? numberGrid(a, b) : null;
  const Row = ({ v, set, label }: { v: number | null; set: (n: number) => void; label: string }) => (
    <div>
      <p className="field-label">{label}</p>
      <div className="mt-1.5 flex gap-2">
        {[1, 2, 3, 4, 5].map((n) => (
          <button key={n} type="button" aria-pressed={v === n} onClick={() => set(n)} className={`h-12 w-12 rounded-xl text-lg font-bold ring-1 transition ${v === n ? "bg-indigo-600 text-white ring-indigo-600" : "bg-white ring-black/10 hover:ring-indigo-300 dark:bg-white/5 dark:ring-white/10"}`}>
            {n}
          </button>
        ))}
      </div>
    </div>
  );
  return (
    <section className="card space-y-4">
      <p className="text-sm text-black/65 dark:text-white/65">
        The questioner recites seven times: <span className="italic">{QUICK.mantra}</span> and then touches one number in each row.
      </p>
      <div className="flex flex-wrap gap-6">
        <Row v={a} set={setA} label="First touch" />
        <Row v={b} set={setB} label="Second touch" />
      </div>
      {r && (
        <Answer title={`Number ${r.number}`}>
          <p className="text-base font-semibold">{r.answer}</p>
          <p className="text-sm">
            Start in the daytime on {r.day}; if not possible, on the night of {r.night}.
          </p>
          <p className="text-xs text-black/55 dark:text-white/55">{r.working} (notes 11.11.1)</p>
        </Answer>
      )}
    </section>
  );
}

function YantraTab() {
  const [picks, setPicks] = useState<Array<number | null>>([null, null, null, null]);
  const [topic, setTopic] = useState(2);
  const done = picks.every((p) => p !== null);
  const r = done ? yantraReading(picks as [number, number, number, number], topic) : null;
  return (
    <section className="card space-y-4">
      <p className="text-sm text-black/65 dark:text-white/65">
        Chant ten times: <span className="italic">{QUICK.mantra}</span> Then touch one number in each yantra, from left to right.
      </p>
      <div className="grid gap-4 sm:grid-cols-4">
        {QUICK.yantras.map((y, i) => (
          <div key={i}>
            <p className="field-label">Yantra {i + 1}</p>
            <div className="mt-1.5 grid grid-cols-3 gap-1.5">
              {y.flat().map((n, j) => (
                <button
                  key={j}
                  type="button"
                  aria-label={`Yantra ${i + 1} number ${n}`}
                  aria-pressed={picks[i] === n}
                  onClick={() => setPicks((p) => p.map((x, k) => (k === i ? n : x)))}
                  className={`aspect-square rounded-lg text-lg font-bold ring-1 transition ${picks[i] === n ? "bg-indigo-600 text-white ring-indigo-600" : j === 4 ? "bg-sky-50 ring-black/10 dark:bg-white/10" : "bg-white ring-black/10 hover:ring-indigo-300 dark:bg-white/5 dark:ring-white/10"}`}
                >
                  {n}
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
      <div>
        <label className="field-label" htmlFor="yantra-topic">
          Topic of the question
        </label>
        <select id="yantra-topic" value={topic} onChange={(e) => setTopic(Number(e.target.value))} className="mt-1.5 w-full rounded-xl border border-black/15 bg-white px-3 py-2 text-sm dark:border-white/15 dark:bg-white/5">
          {QUICK.topics.map((t) => (
            <option key={t.no} value={t.no}>
              {t.no}. {t.topic}
            </option>
          ))}
        </select>
      </div>
      {r && (
        <Answer title={`${r.topic}: remainder ${r.remainder}`}>
          <p className="text-base font-semibold">{r.answer}</p>
          <p className="text-xs text-black/55 dark:text-white/55">{r.working} (notes 11.11.2)</p>
        </Answer>
      )}
    </section>
  );
}
