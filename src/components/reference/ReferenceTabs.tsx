"use client";
// Phase 7 Reference tabs: figure-in-house matrix, scenarios, classification, charts & tables, Prastar index, vowel
// chart, remedies index and sources. All data already in the app; these are browsable views of it.
import Link from "next/link";
import { useMemo, useState } from "react";
import FigureGlyph from "@/components/FigureGlyph";
import { DECISIONS } from "@/lib/data/decisions";
import { FIGURES } from "@/lib/data/figures";
import { NOTES_MATRIX } from "@/lib/data/notes-matrix";
import { NOTES_SCENARIOS } from "@/lib/data/notes-scenarios";
import { GUIDE } from "@/lib/data/practitioner-guide";
import { PRASTARS } from "@/lib/data/prastar";
import { QUICK } from "@/lib/data/quick-methods";
import { SANGRAHA_QUESTIONS } from "@/lib/data/sangraha-questions";
import { AVDAH, AVDAH_RELATION, ELEMENT_RELATION, HOUSE_ELEMENT, aspectingHouse, avdahPosition } from "@/lib/data/strength-tables";
import { HOUSE_THEME } from "@/lib/question-index";
import { VOWEL_LABEL, shodashiQuestions } from "@/lib/engines/quick-methods";
import { figuresOfPlanet } from "@/lib/remedies";
import type { FigurePattern } from "@/lib/types";

const fig = (id: number) => FIGURES.find((f) => f.id === id)!;
const byPattern = (p: string) => FIGURES.find((f) => f.pattern.join("") === p);
const Glyph = ({ p }: { p: string }) => <FigureGlyph pattern={p.split("") as FigurePattern} className="text-indigo-600 dark:text-indigo-300" />;
const input = "w-full rounded-xl border border-black/15 bg-white px-3 py-2 text-sm dark:border-white/15 dark:bg-white/5";
const th = "px-3 py-2 text-left text-xs font-semibold";
const thead = "bg-gradient-to-r from-indigo-600 to-violet-600 text-white";
const row = "align-top odd:bg-white even:bg-indigo-50/40 dark:odd:bg-transparent dark:even:bg-white/[0.03]";
function Scroll({ children }: { children: React.ReactNode }) {
  return <div className="overflow-x-auto rounded-xl ring-1 ring-black/10 dark:ring-white/10">{children}</div>;
}
function Lead({ children }: { children: React.ReactNode }) {
  return <p className="max-w-prose text-sm text-black/60 dark:text-white/60">{children}</p>;
}

// ---------------------------------------------------------------------------- 16 x 16 matrix
export function FigureHouseMatrix() {
  const [figure, setFigure] = useState<number | "">("");
  const [house, setHouse] = useState<number | "">("");
  const [q, setQ] = useState("");
  const cells = useMemo(() => {
    const out: Array<{ f: number; h: number; text: string }> = [];
    for (let f = 1; f <= 16; f++)
      for (let h = 1; h <= 16; h++) {
        if (figure !== "" && f !== figure) continue;
        if (house !== "" && h !== house) continue;
        const text = NOTES_MATRIX[String(f)][String(h)];
        if (q.trim() && !text.toLowerCase().includes(q.trim().toLowerCase())) continue;
        out.push({ f, h, text });
      }
    return out;
  }, [figure, house, q]);
  return (
    <div className="space-y-4" data-testid="ref-matrix">
      <Lead>What each figure means when it falls in each house (notes chapter 10, 256 entries). Pick a figure, a house, or search the text.</Lead>
      <div className="grid gap-2 sm:grid-cols-3">
        <select aria-label="Figure" value={figure} onChange={(e) => setFigure(e.target.value ? Number(e.target.value) : "")} className={input}>
          <option value="">All figures</option>
          {FIGURES.map((f) => (
            <option key={f.id} value={f.id}>
              {f.id}. {f.sourceName}
            </option>
          ))}
        </select>
        <select aria-label="House" value={house} onChange={(e) => setHouse(e.target.value ? Number(e.target.value) : "")} className={input}>
          <option value="">All houses</option>
          {Array.from({ length: 16 }, (_, i) => i + 1).map((h) => (
            <option key={h} value={h}>
              House {h}: {HOUSE_THEME[h]}
            </option>
          ))}
        </select>
        <input aria-label="Search the meanings" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search, e.g. marriage, loss, travel" className={input} />
      </div>
      <p className="text-xs text-black/50 dark:text-white/50">{cells.length} of 256 shown</p>
      <ul className="grid max-h-[40rem] gap-2 overflow-y-auto pr-1 md:grid-cols-2">
        {cells.slice(0, 120).map((c) => (
          <li key={`${c.f}-${c.h}`} className="flex gap-3 rounded-xl bg-white p-3 ring-1 ring-black/10 dark:bg-white/[0.03] dark:ring-white/10">
            <span className="shrink-0 text-indigo-600 dark:text-indigo-300">
              <FigureGlyph pattern={fig(c.f).pattern} />
            </span>
            <span className="min-w-0">
              <span className="block text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                {fig(c.f).sourceName} in House {c.h}
              </span>
              <span className="text-sm text-black/75 dark:text-white/75">{c.text}</span>
            </span>
          </li>
        ))}
      </ul>
      {cells.length > 120 && <p className="text-xs text-black/50 dark:text-white/50">Showing the first 120; narrow by figure, house or search.</p>}
    </div>
  );
}

// ---------------------------------------------------------------------------- scenarios
export function ScenarioTable() {
  const [q, setQ] = useState("");
  const [house, setHouse] = useState<number | "">("");
  const list = NOTES_SCENARIOS.map((s, i) => ({ s, i })).filter(
    ({ s }) => (house === "" || s.house === house) && (!q.trim() || `${s.scenario} ${s.rule} ${s.witness}`.toLowerCase().includes(q.trim().toLowerCase()))
  );
  return (
    <div className="space-y-4" data-testid="ref-scenarios">
      <Lead>The notes&apos; 102 multi-house scenarios (section 3.4): the formula, the witness house and the final reading. &quot;Ask&quot; opens New Prediction set up for it.</Lead>
      <div className="grid gap-2 sm:grid-cols-2">
        <input aria-label="Search scenarios" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search, e.g. abroad, loan, theft" className={input} />
        <select aria-label="Primary house" value={house} onChange={(e) => setHouse(e.target.value ? Number(e.target.value) : "")} className={input}>
          <option value="">All primary houses</option>
          {Array.from({ length: 16 }, (_, i) => i + 1).map((h) => (
            <option key={h} value={h}>
              House {h}
            </option>
          ))}
        </select>
      </div>
      <p className="text-xs text-black/50 dark:text-white/50">{list.length} of 102 shown</p>
      <Scroll>
        <table className="w-full min-w-[640px] text-sm">
          <thead className={thead}>
            <tr>
              <th className={th}>House</th>
              <th className={th}>Scenario</th>
              <th className={th}>Rule</th>
              <th className={th}>Witness</th>
              <th className={th} />
            </tr>
          </thead>
          <tbody>
            {list.map(({ s, i }) => (
              <tr key={i} className={row}>
                <td className="px-3 py-2 font-semibold">{s.house}</td>
                <td className="px-3 py-2">{s.scenario}</td>
                <td className="px-3 py-2 text-black/70 dark:text-white/70">{s.rule}</td>
                <td className="px-3 py-2 text-black/70 dark:text-white/70">{s.witness}</td>
                <td className="px-3 py-2">
                  <Link href={`/new-prediction?s=${i}`} className="text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-300">
                    Ask
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Scroll>
    </div>
  );
}

// ---------------------------------------------------------------------------- classification
const NATURES: Array<[string, string, string]> = [
  ["DAKHIL", "Entering (Dakhil / Aagam)", "Matters come in; good for gains and arrivals."],
  ["KHARIJ", "Exiting (Kharij / Nirgam)", "Matters go out; good for release, departure and loss of trouble."],
  ["SABIT", "Fixed (Sabit / Sthir)", "Matters stay as they are."],
  ["MUNQALIB", "Changeable (Munqalib / Dwiswabhav)", "Matters fluctuate or change."],
];
export function ClassificationTables() {
  return (
    <div className="space-y-6" data-testid="ref-classification">
      <Lead>The 16 figures grouped by movement and by element (Final book p. 97), with each figure&apos;s planet and auspiciousness.</Lead>
      <div className="grid gap-3 md:grid-cols-2">
        {NATURES.map(([n, title, sub]) => (
          <div key={n} className="rounded-2xl bg-white p-4 ring-1 ring-black/10 dark:bg-white/[0.03] dark:ring-white/10">
            <h3 className="font-semibold">{title}</h3>
            <p className="text-xs text-black/55 dark:text-white/55">{sub}</p>
            <ul className="mt-3 grid grid-cols-2 gap-2">
              {FIGURES.filter((f) => f.nature === n).map((f) => (
                <li key={f.id} className="flex items-center gap-2 rounded-lg bg-indigo-50/60 p-2 text-xs dark:bg-white/5">
                  <span className="text-indigo-600 dark:text-indigo-300">
                    <FigureGlyph pattern={f.pattern} />
                  </span>
                  <span>
                    <span className="block font-semibold">
                      #{f.id} {f.sourceName}
                    </span>
                    {f.lord}, {f.auspiciousness}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="grid gap-3 md:grid-cols-4">
        {(["Fire", "Air", "Water", "Earth"] as const).map((el) => (
          <div key={el} className="rounded-2xl bg-white p-4 ring-1 ring-black/10 dark:bg-white/[0.03] dark:ring-white/10">
            <h3 className="font-semibold">{el}</h3>
            <p className="text-xs text-black/55 dark:text-white/55">
              Friend {ELEMENT_RELATION[el].friend}, enemy {ELEMENT_RELATION[el].enemy}, moderate {ELEMENT_RELATION[el].moderate}
            </p>
            <ul className="mt-2 space-y-1 text-sm">
              {FIGURES.filter((f) => f.element === el).map((f) => (
                <li key={f.id} className="flex items-center gap-2">
                  <span className="text-indigo-600 dark:text-indigo-300">
                    <FigureGlyph pattern={f.pattern} />
                  </span>
                  #{f.id} {f.sourceName}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------- charts & tables
/** Final book p. 315: element, age, colour and build, nature, gender, direction, figures. */
const ELEMENT_TRAITS = [
  ["Fire", "Youth", "Yellow; tall", "Knowledgeable; angry as well as cheerful", "Male", "East", "Lahyan, Kabjatul Kharij, Nusratul Kharij, Utpatul Kharij"],
  ["Air", "Young adult", "Reddish; tall, somewhat heavy", "Restless yet calm, talkative, an average worker", "Male", "West", "Farha, Humra, Utpatul Dakhil, Ijjatama"],
  ["Water", "Mature", "Very fair and beautiful; average height", "-", "Female", "North", "Bayaj, Nusratul Dakhil, Naki, Tareekh"],
  ["Earth", "Old age", "Dark; heavy-set", "Dull-witted, spoils work, solitary", "Female", "South", "Kabjatul Dakhil, Jamaat, Ukla, Ankish"],
];
export function ChartTables() {
  const positions = Array.from({ length: 16 }, (_, i) => i + 1);
  const posPattern = (pos: number) => FIGURES.find((f) => avdahPosition(f.pattern) === pos)!;
  return (
    <div className="space-y-8" data-testid="ref-charts">
      <section className="space-y-2">
        <h3 className="section-title text-lg">Element of each house</h3>
        <Lead>The element of each house, by the Final book&apos;s trikona scheme (p. 316).</Lead>
        <Scroll>
          <table className="w-full min-w-[640px] text-sm">
            <thead className={thead}>
              <tr>
                <th className={th}>Scheme</th>
                {positions.map((h) => (
                  <th key={h} className={th}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr className={row}>
                <td className="px-3 py-2 font-semibold">Final book p. 316</td>
                {positions.map((h) => (
                  <td key={h} className="px-3 py-2">
                    {HOUSE_ELEMENT[h]}
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </Scroll>
      </section>
      <section className="space-y-2">
        <h3 className="section-title text-lg">What each element describes</h3>
        <Lead>From the Final book, p. 315.</Lead>
        <Scroll>
          <table className="w-full min-w-[640px] text-sm" data-testid="element-traits">
            <thead className={thead}>
              <tr>
                {["Element", "Age", "Colour and build", "Nature", "Gender", "Direction", "Figures"].map((h) => (
                  <th key={h} className={th}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ELEMENT_TRAITS.map((r) => (
                <tr key={r[0]} className={row}>
                  {r.map((c, i) => (
                    <td key={i} className="px-3 py-2">
                      {c}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Scroll>
      </section>
      <section className="space-y-2">
        <h3 className="section-title text-lg">Avdah / Tamtam row chart and friend / enemy table</h3>
        <Lead>Notes 2.7, 2.7.1 and 2.9 (Final book pp. 272-279): each figure in binary order of its dots, its life status, and its one friend, enemy and neutral counterpart.</Lead>
        <Scroll>
          <table className="w-full min-w-[720px] text-sm">
            <thead className={thead}>
              <tr>
                {["Position", "Figure", "Life status", "Result", "Friend", "Enemy", "Neutral"].map((h) => (
                  <th key={h} className={th}>
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {positions.map((pos) => {
                const f = posPattern(pos);
                const r = AVDAH_RELATION[pos];
                const cell = (p: string) => (
                  <span className="flex items-center gap-2">
                    <Glyph p={p} /> {byPattern(p)?.sourceName}
                  </span>
                );
                return (
                  <tr key={pos} className={row}>
                    <td className="px-3 py-2 font-semibold">{pos}</td>
                    <td className="px-3 py-2">
                      <span className="flex items-center gap-2">
                        <FigureGlyph pattern={f.pattern} className="text-indigo-600 dark:text-indigo-300" /> {f.sourceName}
                      </span>
                    </td>
                    <td className="px-3 py-2">{AVDAH[pos].status}</td>
                    <td className="px-3 py-2">{AVDAH[pos].result}</td>
                    <td className="px-3 py-2">{cell(r.friend)}</td>
                    <td className="px-3 py-2">{cell(r.enemy)}</td>
                    <td className="px-3 py-2">{cell(r.neutral)}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </Scroll>
      </section>
      <section className="space-y-2">
        <h3 className="section-title text-lg">Sopan Chakra (ladder)</h3>
        <Lead>Notes 2.8: the step-by-step ladder of manifestation for each base element. Reference only: the notes give no rule that turns it into a reading.</Lead>
        <Scroll>
          <table className="w-full min-w-[640px] text-sm">
            <thead className={thead}>
              <tr>
                <th className={th}>Base element</th>
                {Array.from({ length: 8 }, (_, i) => (
                  <th key={i} className={th}>
                    Step {i + 1}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {QUICK.sopan.map((r) => (
                <tr key={r.element} className={row}>
                  <td className="px-3 py-2 font-semibold">{r.element}</td>
                  {r.steps.map((p, i) => (
                    <td key={i} className="px-3 py-2">
                      <span className="flex flex-col items-start gap-1">
                        <Glyph p={p} />
                        <span className="text-xs text-black/60 dark:text-white/60">{byPattern(p)?.sourceName}</span>
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Scroll>
      </section>
      <section className="space-y-2">
        <h3 className="section-title text-lg">Opposition aspect (Mukabil Drishti)</h3>
        <Lead>Notes 2.12: each house is aspected by the house 7 places away.</Lead>
        <div className="flex flex-wrap gap-2 text-sm">
          {Array.from({ length: 6 }, (_, i) => i + 1).map((h) => (
            <span key={h} className="rounded-full bg-indigo-50 px-3 py-1 font-semibold text-indigo-800 dark:bg-white/10 dark:text-indigo-100">
              House {h} faces House {aspectingHouse(h)}
            </span>
          ))}
        </div>
      </section>
      <section className="space-y-2">
        <h3 className="section-title text-lg">Vijadah row time chart</h3>
        <Lead>Notes 2.10 (Final book p. 277): value at the result figure&apos;s place. Places 1-4 days, 5-8 weeks, 9-12 months, 13-16 years.</Lead>
        <Scroll>
          <table className="w-full min-w-[900px] text-xs">
            <thead className={thead}>
              <tr>
                <th className={th}>Place</th>
                {QUICK.vijadahFaces.map((p, i) => (
                  <th key={i} className={th}>
                    <span className="flex flex-col items-center gap-1">
                      <FigureGlyph pattern={p.split("") as FigurePattern} />
                      <span className="font-normal">{byPattern(p)?.sourceName}</span>
                    </span>
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {QUICK.vijadah.map((r, i) => (
                <tr key={i} className={row}>
                  <td className="px-2 py-1.5 font-semibold">{i + 1}</td>
                  {r.map((v, j) => (
                    <td key={j} className="px-2 py-1.5 text-center">
                      {v}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Scroll>
      </section>
    </div>
  );
}

// ---------------------------------------------------------------------------- Prastar index
export function PrastarIndex() {
  const [q, setQ] = useState("");
  const [topic, setTopic] = useState<number | "">("");
  const [open, setOpen] = useState<number | null>(null);
  const hits = useMemo(() => {
    const term = q.trim().toLowerCase();
    if (!term) return [];
    const out: Array<{ p: number; t: number; text: string }> = [];
    for (const p of PRASTARS)
      p.answers.forEach((a, i) => {
        if ((topic === "" || topic === i + 1) && a.toLowerCase().includes(term)) out.push({ p: p.number, t: i + 1, text: a });
      });
    return out;
  }, [q, topic]);
  return (
    <div className="space-y-4" data-testid="ref-prastar">
      <Lead>The 128 Prastars (Ramal Jyotish Sangraha), each fixed by the figures in Places 13, 14 and 15, with 31 answers. Search the answers or open a Prastar.</Lead>
      <Link href="/prastar" className="btn-secondary">
        Walk through the 31 answers for my last chart
      </Link>
      <div className="grid gap-2 sm:grid-cols-2">
        <input aria-label="Search the answers" value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search answers, e.g. marriage, wealth" className={input} />
        <select aria-label="Question" value={topic} onChange={(e) => setTopic(e.target.value ? Number(e.target.value) : "")} className={input}>
          <option value="">All 31 questions</option>
          {SANGRAHA_QUESTIONS.map((s) => (
            <option key={s.no} value={s.no}>
              {s.no}. {s.topic}
            </option>
          ))}
        </select>
      </div>
      {q.trim() && (
        <div>
          <p className="text-xs text-black/50 dark:text-white/50">{hits.length} answers found{hits.length > 60 ? " (first 60 shown)" : ""}</p>
          <ul className="mt-2 space-y-1.5">
            {hits.slice(0, 60).map((h) => (
              <li key={`${h.p}-${h.t}`} className="rounded-lg bg-white px-3 py-2 text-sm ring-1 ring-black/10 dark:bg-white/[0.03] dark:ring-white/10">
                <button type="button" onClick={() => setOpen(h.p)} className="font-semibold text-indigo-700 hover:underline dark:text-indigo-300">
                  Prastar {h.p}
                </button>
                , question {h.t} ({SANGRAHA_QUESTIONS[h.t - 1].shortName}): {h.text}
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-8 lg:grid-cols-[repeat(16,minmax(0,1fr))]">
        {PRASTARS.map((p) => (
          <button key={p.number} type="button" aria-pressed={open === p.number} onClick={() => setOpen(open === p.number ? null : p.number)} className={`rounded-lg py-1.5 text-xs font-semibold ring-1 ${open === p.number ? "bg-indigo-600 text-white ring-indigo-600" : "bg-white ring-black/10 hover:ring-indigo-300 dark:bg-white/5 dark:ring-white/10"}`}>
            {p.number}
          </button>
        ))}
      </div>
      {open !== null && (() => {
        const p = PRASTARS[open - 1];
        return (
          <div className="rounded-2xl bg-white p-4 ring-1 ring-black/10 dark:bg-white/[0.03] dark:ring-white/10" data-testid="prastar-detail">
            <div className="flex flex-wrap items-center gap-4">
              <h3 className="section-title text-lg">Prastar {p.number}</h3>
              {(["fig14", "fig15", "fig13"] as const).map((k) => (
                <span key={k} className="flex items-center gap-1.5 text-xs">
                  Place {k.slice(3)}: <Glyph p={p[k]} /> {byPattern(p[k])?.sourceName}
                </span>
              ))}
              {p.bookPages && <span className="text-xs text-black/50 dark:text-white/50">Book pp. {p.bookPages.join("-")}</span>}
            </div>
            <ol className="mt-3 space-y-1 text-sm">
              {p.answers.map((a, i) => (
                <li key={i}>
                  <span className="font-semibold">{i + 1}. {SANGRAHA_QUESTIONS[i].shortName}:</span> {a}
                </li>
              ))}
            </ol>
          </div>
        );
      })()}
    </div>
  );
}

// ---------------------------------------------------------------------------- vowel chart
export function VowelChart() {
  const [vowel, setVowel] = useState(QUICK.shodashi.vowels[0]);
  const qs = shodashiQuestions();
  const seq = QUICK.shodashi.sequence;
  return (
    <div className="space-y-6" data-testid="ref-vowels">
      <Lead>The Ramal Shodashi chart (Trifala Ramal): question (row) by figure (column) gives a vowel; each vowel&apos;s table gives the answer for the figure. Use it on the Quick methods page.</Lead>
      <Scroll>
        <table className="w-full min-w-[960px] text-xs">
          <thead className={thead}>
            <tr>
              <th className={th}>Question</th>
              {seq.map((id) => (
                <th key={id} className={th}>
                  <span className="flex flex-col items-center gap-1">
                    <FigureGlyph pattern={fig(id).pattern} />
                    <span className="font-normal">{fig(id).sourceName}</span>
                  </span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {qs.map((q) => (
              <tr key={q.row} className={row}>
                <td className="min-w-[14rem] px-2 py-1.5">
                  {q.row}. {q.text}
                </td>
                {seq.map((id, i) => (
                  <td key={id} className="px-2 py-1.5 text-center font-semibold">
                    {VOWEL_LABEL[QUICK.shodashi.vowels[(q.row - 1 + i) % 16]]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </Scroll>
      <div>
        <div className="flex flex-wrap gap-1.5">
          {QUICK.shodashi.vowels.map((v) => (
            <button key={v} type="button" aria-pressed={vowel === v} onClick={() => setVowel(v)} className={`rounded-full px-3 py-1 text-xs font-semibold ring-1 ${vowel === v ? "bg-indigo-600 text-white ring-indigo-600" : "bg-white ring-black/10 dark:bg-white/5 dark:ring-white/10"}`}>
              {VOWEL_LABEL[v]}
            </button>
          ))}
        </div>
        <ul className="mt-3 grid gap-2 md:grid-cols-2">
          {seq.map((id) => (
            <li key={id} className="flex gap-3 rounded-xl bg-white p-3 text-sm ring-1 ring-black/10 dark:bg-white/[0.03] dark:ring-white/10">
              <span className="shrink-0 text-indigo-600 dark:text-indigo-300">
                <FigureGlyph pattern={fig(id).pattern} />
              </span>
              <span>
                <span className="block text-xs font-semibold text-indigo-700 dark:text-indigo-300">{fig(id).sourceName}</span>
                {QUICK.shodashi.answers[vowel][String(id)]}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------- remedies index
export function RemedyIndex() {
  return (
    <div className="space-y-4" data-testid="ref-remedies">
      <Lead>The nine planets, the figures they rule (Sthir Kundali, Final book p. 97) and what each helps with. Full remedies, mantras and rituals are in the Guide.</Lead>
      <div className="grid gap-3 md:grid-cols-3">
        {GUIDE.planets.map((p) => (
          <Link key={p.planet} href={`/guide?tab=remedies&planet=${p.planet}`} className="block rounded-2xl bg-white p-4 ring-1 ring-black/10 transition hover:-translate-y-0.5 hover:ring-indigo-300 dark:bg-white/[0.03] dark:ring-white/10">
            <p className="font-semibold">{p.name}</p>
            <p className="mt-1 flex flex-wrap gap-1.5 text-xs">
              {figuresOfPlanet(p.planet).map((f) => (
                <span key={f.id} className="rounded-full bg-indigo-50 px-2 py-0.5 font-semibold text-indigo-800 dark:bg-white/10 dark:text-indigo-100">
                  #{f.id} {f.sourceName}
                </span>
              ))}
            </p>
            <p className="mt-2 text-sm text-black/70 dark:text-white/70">{p.helps}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------- sources
const DOCUMENTS: Array<[string, string]> = [
  ["Ramal_Shastra_Notes_Final.docx", "The authority: every rule, question bank, scenario, relationship, house section, technique and remedy. Overrides every other source."],
  ["Final Ramal book 09.10.2026.pdf", "Used where the notes are silent or in doubt, and to check the notes page by page (classical rules pp. 318-349; Sthir Kundali p. 97; Avdah pp. 272-279; Vijadah p. 277; ban on Amavasya / Purnima p. 98)."],
  ["Ramal_Jyotish_Sangraha_Pages_1_to_263_English-Final.xlsx", "The 128 Prastars and their 31 answers (24 translation corrections checked on the Hindi pages)."],
  ["Ramal Jyotis Sangraha.pdf", "The Hindi scan used to check the Prastar translations."],
  ["Ramal Calculation.xlsx", "The original calculation workbook: chart construction, timings and the regression oracle."],
  ["Ramal-jyotish.pdf", "The Judgement Library (41 rules) where the notes do not give the rule."],
  ["Answers to the Vowel Letters - Trifala Ramal.xlsx / .pdf", "The 16-question Ramal Shodashi chart and its vowel answer tables."],
  ["Class of 25 December 2026 (transcript and two table pages)", "Class points only, labelled 'From class'. Below the notes and the book, and never changes a book answer."],
];
export function SourcesTab() {
  return (
    <div className="space-y-6" data-testid="ref-sources">
      <section className="space-y-2">
        <h3 className="section-title text-lg">Documents and how they are used</h3>
        <Lead>Order of authority: the notes first; the Final Ramal book where the notes are silent; owner rulings settle conflicts. Everything on screen is in English.</Lead>
        <ul className="space-y-2">
          {DOCUMENTS.map(([d, use]) => (
            <li key={d} className="rounded-xl bg-white p-3 ring-1 ring-black/10 dark:bg-white/[0.03] dark:ring-white/10">
              <p className="text-sm font-semibold">{d}</p>
              <p className="text-sm text-black/70 dark:text-white/70">{use}</p>
            </li>
          ))}
        </ul>
      </section>
      {DECISIONS.filter((s) => s.rows.length).map((s) => (
        <section key={s.title} className="space-y-2">
          <h3 className="section-title text-lg">{s.title}</h3>
          <Scroll>
            <table className="w-full min-w-[640px] text-sm">
              <thead className={thead}>
                <tr>
                  {(s.head ?? []).map((h) => (
                    <th key={h} className={th}>
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {s.rows.map((r, i) => (
                  <tr key={i} className={row}>
                    {r.map((c, j) => (
                      <td key={j} className={`px-3 py-2 ${j === 0 ? "font-semibold" : "text-black/75 dark:text-white/75"}`}>
                        {c}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </Scroll>
        </section>
      ))}
    </div>
  );
}
