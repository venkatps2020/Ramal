"use client";
import { QUESTION_COUNT } from "@/lib/data/all-questions";
import { CLASSICAL_RULES } from "@/lib/data/house-rules";
import { rulesForHouse } from "@/lib/engines/house-rules";
import { bookRule, bookSetup } from "@/lib/book-questions";
import { useMemo, useRef, useState } from "react";
import { SANGRAHA_QUESTIONS } from "@/lib/data/sangraha-questions";
import { HOUSE_THEME, INDEX, KIND_LABEL, LIFE_AREAS, search, searchArea, stem, type EntryKind, type IndexEntry, type SearchHit } from "@/lib/question-index";
import { scenarioSetupToQuestion, setupForTopic, type QuestionSetup } from "@/lib/question-search";
import type { HistoryEntry } from "@/lib/history";

const KIND_STYLE: Record<EntryKind, string> = {
  BOOK: "bg-sky-100 text-sky-900 dark:bg-sky-400/20 dark:text-sky-200",
  CLASS: "bg-violet-100 text-violet-900 dark:bg-violet-400/20 dark:text-violet-200",
  QUESTION: "bg-indigo-100 text-indigo-800 dark:bg-indigo-400/20 dark:text-indigo-200",
  SCENARIO: "bg-violet-100 text-violet-800 dark:bg-violet-400/20 dark:text-violet-200",
  TOPIC: "bg-amber-100 text-amber-900 dark:bg-amber-400/20 dark:text-amber-200",
  RELATIVE: "bg-rose-100 text-rose-800 dark:bg-rose-400/20 dark:text-rose-200",
  HOUSE: "bg-emerald-100 text-emerald-800 dark:bg-emerald-400/20 dark:text-emerald-200",
};
const TRIKONA_TONE = (h: number) =>
  [1, 5, 9, 13].includes(h)
    ? "from-amber-400 to-orange-500"
    : [2, 6, 10, 14].includes(h)
      ? "from-emerald-500 to-teal-600"
      : [3, 7, 11, 15].includes(h)
        ? "from-rose-500 to-pink-600"
        : "from-indigo-500 to-violet-600";

/** Bold the words of the text that match the query (by stem). */
function Highlight({ text, stems }: { text: string; stems: Set<string> }) {
  if (stems.size === 0) return <>{text}</>;
  const parts = text.split(/([A-Za-z0-9]+)/);
  return (
    <>
      {parts.map((p, i) =>
        /^[A-Za-z0-9]+$/.test(p) && stems.has(stem(p)) ? (
          <mark key={i} className="rounded bg-amber-200/70 px-0.5 text-inherit dark:bg-amber-400/30">
            {p}
          </mark>
        ) : (
          <span key={i}>{p}</span>
        )
      )}
    </>
  );
}

function Badges({ e }: { e: IndexEntry }) {
  const s = e.setup;
  return (
    <span className="mt-1 flex flex-wrap gap-1 text-xs font-semibold">
      <span className={`rounded-full px-2 py-0.5 ${KIND_STYLE[e.kind]}`}>{KIND_LABEL[e.kind]}</span>
      <span className="rounded-full bg-black/5 px-2 py-0.5 text-black/70 dark:bg-white/10 dark:text-white/70">House {s.house}</span>
      {s.formulaHouses && <span className="rounded-full bg-black/5 px-2 py-0.5 text-black/70 dark:bg-white/10 dark:text-white/70">{s.formulaHouses.map((h) => `H${h}`).join(" + ")}</span>}
      {e.kind !== "BOOK" && e.kind !== "CLASS" && <span className="rounded-full bg-black/5 px-2 py-0.5 text-black/70 dark:bg-white/10 dark:text-white/70">{s.type === "AGAM" ? "Agam (incoming)" : "Nirgam (outgoing)"}</span>}
      {e.guided && <span className="rounded-full bg-fuchsia-100 px-2 py-0.5 text-fuchsia-800 dark:bg-fuchsia-400/20 dark:text-fuchsia-200">Guided procedure</span>}
    </span>
  );
}

function ResultButton({ hit, stems, active, onPick, onHover }: { hit: SearchHit; stems: Set<string>; active: boolean; onPick: () => void; onHover: () => void }) {
  const e = hit.entry;
  return (
    <button
      type="button"
      aria-current={active ? "true" : undefined}
      onMouseEnter={onHover}
      onClick={onPick}
      className={`block w-full rounded-xl border p-3 text-left transition ${
        active ? "border-indigo-400 bg-indigo-50 shadow-sm dark:border-indigo-400/60 dark:bg-indigo-400/10" : "border-black/10 bg-white hover:border-indigo-300 dark:border-white/10 dark:bg-white/[0.03]"
      }`}
    >
      <span className="block text-sm font-semibold">
        <Highlight text={e.kind === "SCENARIO" ? `${e.title} (scenario)` : e.title} stems={stems} />
      </span>
      <span className="mt-0.5 block text-sm text-black/65 dark:text-white/65">
        <Highlight text={e.detail} stems={stems} />
      </span>
      <Badges e={e} />
      {hit.missing.length > 0 && <span className="mt-1 block text-xs text-black/45 dark:text-white/45">Not found: {hit.missing.join(", ")}</span>}
    </button>
  );
}

type View = { kind: "home" } | { kind: "area"; id: string } | { kind: "house"; house: number };

/** Setup for a history entry, so "Recently asked" can repeat it. */
function setupFromHistory(h: HistoryEntry): QuestionSetup | null {
  if (h.questionKey) return INDEX.find((e) => e.id === `q${h.questionKey}`)?.setup ?? null;
  if (h.scenarioIndex != null) return scenarioSetupToQuestion(h.scenarioIndex);
  if (h.topicNo) return setupForTopic(h.topicNo);
  return null;
}

/**
 * "What do you want to ask?": one search over the standard questions, 102 scenarios, 31 classic topics, 124 relatives and
 * 16 houses, plus browsing by life area or by house, and the recently asked questions.
 */
export default function QuestionPicker({ onPick, history = [], compact = false, idPrefix = "" }: { onPick: (setup: QuestionSetup) => void; history?: HistoryEntry[]; compact?: boolean; /** Keeps ids unique when a second picker is on the page. */ idPrefix?: string }) {
  const [browseOpen, setBrowseOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [kindFilter, setKindFilter] = useState<EntryKind | null>(null);
  const [view, setView] = useState<View>({ kind: "home" });
  const [houseFilter, setHouseFilter] = useState("");
  const [active, setActive] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const allHits = useMemo(() => search(query, { limit: 60 }), [query]);
  const counts = useMemo(() => {
    const c: Partial<Record<EntryKind, number>> = {};
    for (const h of allHits) c[h.entry.kind] = (c[h.entry.kind] ?? 0) + 1;
    return c;
  }, [allHits]);
  const hits = (kindFilter ? allHits.filter((h) => h.entry.kind === kindFilter) : allHits).slice(0, 12);
  const stems = useMemo(() => new Set(query.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length >= 3).map(stem)), [query]);
  const recent = useMemo(() => {
    const seen = new Set<string>();
    const out: QuestionSetup[] = [];
    for (const h of history) {
      const s = setupFromHistory(h);
      if (s && !seen.has(s.label)) {
        seen.add(s.label);
        out.push(s);
      }
      if (out.length >= 6) break;
    }
    return out;
  }, [history]);

  function pick(setup: QuestionSetup) {
    onPick(setup);
    setBrowseOpen(false);
    setQuery("");
    setKindFilter(null);
    setView({ kind: "home" });
  }
  function onKey(e: React.KeyboardEvent) {
    if (!query.trim() || hits.length === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActive((a) => Math.min(hits.length - 1, a + 1));
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === "Enter") {
      e.preventDefault();
      pick(hits[Math.min(active, hits.length - 1)].entry.setup);
    } else if (e.key === "Escape") setQuery("");
  }

  const full = hits.filter((h) => h.matched === h.of);
  const partial = hits.filter((h) => h.matched < h.of);

  return (
    <div className="space-y-4">
      <div>
        <label htmlFor={`${idPrefix}question-search`} className="field-label">
          What do you want to ask?
        </label>
        <div className="relative mt-1.5">
          <span aria-hidden className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-indigo-500">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </span>
          <input
            id={`${idPrefix}question-search`}
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setActive(0);
              setKindFilter(null);
            }}
            onKeyDown={onKey}
            aria-controls={`${idPrefix}question-results`}
            autoComplete="off"
            placeholder="Type in your own words, e.g. job abroad, loan, court case, will my wife come back"
            className="w-full rounded-2xl border-2 border-indigo-200 bg-white py-3 pl-11 pr-24 text-base shadow-sm outline-none transition focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/15 dark:border-indigo-400/30 dark:bg-white/5"
          />
          {query && (
            <button
              type="button"
              onClick={() => {
                setQuery("");
                inputRef.current?.focus();
              }}
              className="absolute right-2 top-1/2 -translate-y-1/2 rounded-xl px-3 py-1.5 text-xs font-semibold text-indigo-700 hover:bg-indigo-50 dark:text-indigo-200 dark:hover:bg-white/10"
            >
              Clear
            </button>
          )}
        </div>
        <p className="mt-1 text-xs text-black/45 dark:text-white/45">
          Searches the book&apos;s {CLASSICAL_RULES.length} questions, {QUESTION_COUNT} standard questions, 102 scenarios, 31 classic topics and 124 relatives. Everyday words work too (wife, abroad, sick).
          Use the arrow keys and Enter to choose.
        </p>
      </div>

      {query.trim() ? (
        <div id={`${idPrefix}question-results`} aria-label="Matching questions" aria-live="polite" className="space-y-3">
          {allHits.length === 0 ? (
            <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-900 dark:bg-amber-400/10 dark:text-amber-200">
              Nothing matched. Try fewer or simpler words, or browse by life area or by house below.
            </p>
          ) : (
            <>
              <div className="flex flex-wrap gap-1.5">
                <button type="button" aria-pressed={kindFilter === null} onClick={() => setKindFilter(null)} className={`rounded-full px-3 py-1 text-xs font-semibold ${kindFilter === null ? "bg-indigo-600 text-white" : "bg-black/5 dark:bg-white/10"}`}>
                  All ({allHits.length})
                </button>
                {(Object.keys(KIND_LABEL) as EntryKind[])
                  .filter((k) => counts[k])
                  .map((k) => (
                    <button key={k} type="button" aria-pressed={kindFilter === k} onClick={() => { setKindFilter(k); setActive(0); }} className={`rounded-full px-3 py-1 text-xs font-semibold ${kindFilter === k ? "bg-indigo-600 text-white" : KIND_STYLE[k]}`}>
                      {KIND_LABEL[k]} ({counts[k]})
                    </button>
                  ))}
              </div>
              {full.length > 0 && (
                <div className="space-y-2">
                  {full.map((h) => (
                    <ResultButton key={h.entry.id} hit={h} stems={stems} active={hits.indexOf(h) === active} onHover={() => setActive(hits.indexOf(h))} onPick={() => pick(h.entry.setup)} />
                  ))}
                </div>
              )}
              {partial.length > 0 && (
                <div className="space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-wide text-black/45 dark:text-white/45">{full.length ? "Close matches" : "Best partial matches"}</p>
                  {partial.map((h) => (
                    <ResultButton key={h.entry.id} hit={h} stems={stems} active={hits.indexOf(h) === active} onHover={() => setActive(hits.indexOf(h))} onPick={() => pick(h.entry.setup)} />
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      ) : view.kind === "area" ? (
        <AreaList id={view.id} onBack={() => setView({ kind: "home" })} onPick={pick} />
      ) : view.kind === "house" ? (
        <HouseList house={view.house} filter={houseFilter} setFilter={setHouseFilter} onBack={() => setView({ kind: "home" })} onPick={pick} />
      ) : compact && !browseOpen ? (
        <button type="button" onClick={() => setBrowseOpen(true)} className="btn-secondary">
          Browse questions by life area or house
        </button>
      ) : (
        <div className="space-y-5">
          {recent.length > 0 && (
            <div>
              <p className="field-label">Recently asked</p>
              <div className="mt-1.5 flex flex-wrap gap-2">
                {recent.map((s) => (
                  <button key={s.label} type="button" onClick={() => pick(s)} className="rounded-full bg-white px-3 py-1.5 text-sm shadow-sm ring-1 ring-black/10 hover:ring-indigo-300 dark:bg-white/5 dark:ring-white/10">
                    {s.label} <span className="text-xs text-black/45 dark:text-white/45">H{s.house}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
          <div>
            <p className="field-label">Browse by life area</p>
            <div className="mt-1.5 flex flex-wrap gap-2">
              {LIFE_AREAS.map((a) => (
                <button key={a.id} type="button" onClick={() => setView({ kind: "area", id: a.id })} className="rounded-full bg-gradient-to-r from-indigo-50 to-violet-50 px-3.5 py-1.5 text-sm font-medium text-indigo-800 ring-1 ring-indigo-100 transition hover:from-indigo-100 hover:to-violet-100 dark:from-white/5 dark:to-white/5 dark:text-indigo-100 dark:ring-white/10">
                  {a.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <p className="field-label">Browse by house</p>
            <div className="mt-1.5 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {Array.from({ length: 16 }, (_, i) => i + 1).map((h) => (
                <button
                  key={h}
                  type="button"
                  onClick={() => {
                    setHouseFilter("");
                    setView({ kind: "house", house: h });
                  }}
                  className="flex items-start gap-2 rounded-xl bg-white p-2.5 text-left shadow-sm ring-1 ring-black/10 transition hover:-translate-y-0.5 hover:ring-indigo-300 dark:bg-white/5 dark:ring-white/10"
                >
                  <span className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-gradient-to-br ${TRIKONA_TONE(h)} text-sm font-bold text-white`}>{h}</span>
                  <span className="text-xs leading-snug text-black/70 dark:text-white/70">{HOUSE_THEME[h]}</span>
                </button>
              ))}
            </div>
          </div>
          <div>
            <label className="field-label" htmlFor={`${idPrefix}book-select`}>
              Or one of the book&apos;s {CLASSICAL_RULES.length} questions
            </label>
            <select
              id={`${idPrefix}book-select`}
              defaultValue=""
              onChange={(e) => {
                const rule = bookRule(e.target.value);
                if (rule) pick(bookSetup(rule));
                e.target.value = "";
              }}
              className="mt-1.5 w-full rounded-xl border border-black/15 bg-white px-3 py-2 text-sm dark:border-white/15 dark:bg-white/5"
            >
              <option value="">Choose a question...</option>
              {Array.from({ length: 12 }, (_, i) => i + 1).map((h) => (
                <optgroup key={h} label={`House ${h}: ${HOUSE_THEME[h]}`}>
                  {rulesForHouse(h).map((r) => (
                    <option key={r.key} value={bookSetup(r).questionKey!}>
                      {r.no}. {r.question}
                    </option>
                  ))}
                </optgroup>
              ))}
            </select>
          </div>
          <div>
            <label className="field-label" htmlFor={`${idPrefix}topic-select`}>
              Or one of the 31 classic questions
            </label>
            <select
              id={`${idPrefix}topic-select`}
              defaultValue=""
              onChange={(e) => {
                const s = e.target.value ? setupForTopic(Number(e.target.value)) : null;
                if (s) pick(s);
                else if (e.target.value)
                  pick({ label: "Silent question", house: 1, type: "AGAM", method: "DIRECT", formulaHouses: null, topicNo: 1, questionKey: null, scenarioIndex: null, source: "Sangraha question 1" });
                e.target.value = "";
              }}
              className="mt-1.5 w-full rounded-xl border border-black/15 bg-white px-3 py-2 text-sm dark:border-white/15 dark:bg-white/5"
            >
              <option value="">Choose a topic...</option>
              {SANGRAHA_QUESTIONS.map((q) => (
                <option key={q.no} value={q.no}>
                  {q.no}. {q.topic}
                </option>
              ))}
            </select>
          </div>
        </div>
      )}
    </div>
  );
}

function BackBar({ title, onBack, count }: { title: string; onBack: () => void; count: number }) {
  return (
    <div className="flex items-center justify-between gap-3">
      <button type="button" onClick={onBack} className="btn-secondary">
        Back to all ways of choosing
      </button>
      <p className="text-sm font-semibold">
        {title} <span className="text-black/45 dark:text-white/45">({count})</span>
      </p>
    </div>
  );
}

function AreaList({ id, onBack, onPick }: { id: string; onBack: () => void; onPick: (s: QuestionSetup) => void }) {
  const area = LIFE_AREAS.find((a) => a.id === id)!;
  const hits = useMemo(() => searchArea(id), [id]);
  const byHouse = useMemo(() => {
    const m = new Map<number, SearchHit[]>();
    for (const h of hits) m.set(h.entry.house, [...(m.get(h.entry.house) ?? []), h]);
    return [...m.entries()].sort((a, b) => b[1].length - a[1].length);
  }, [hits]);
  const stems = useMemo(() => new Set(area.words.split(" ").map(stem)), [area]);
  return (
    <div className="space-y-3">
      <BackBar title={area.label} onBack={onBack} count={hits.length} />
      <div className="max-h-[32rem] space-y-4 overflow-y-auto pr-1">
        {byHouse.map(([house, list]) => (
          <div key={house}>
            <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">
              House {house}: {HOUSE_THEME[house]} ({list.length})
            </p>
            <div className="space-y-2">
              {list.map((h) => (
                <ResultButton key={h.entry.id} hit={h} stems={stems} active={false} onHover={() => {}} onPick={() => onPick(h.entry.setup)} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function HouseList({ house, filter, setFilter, onBack, onPick }: { house: number; filter: string; setFilter: (s: string) => void; onBack: () => void; onPick: (s: QuestionSetup) => void }) {
  const entries = useMemo(() => INDEX.filter((e) => e.house === house && e.kind !== "HOUSE" && e.kind !== "TOPIC"), [house]);
  const shown = useMemo(() => {
    if (!filter.trim()) return entries.map((entry) => ({ entry, matched: 0, of: 0, score: 0, missing: [] }) as SearchHit);
    return search(filter, { house, limit: 200 }).filter((h) => h.entry.kind !== "HOUSE" && h.entry.kind !== "TOPIC");
  }, [entries, filter, house]);
  const stems = useMemo(() => new Set(filter.toLowerCase().split(/[^a-z0-9]+/).filter((w) => w.length >= 3).map(stem)), [filter]);
  const general = INDEX.find((e) => e.id === `h${house}`)!;
  return (
    <div className="space-y-3">
      <BackBar title={`House ${house}: ${HOUSE_THEME[house]}`} onBack={onBack} count={entries.length} />
      <div className="flex flex-wrap gap-2">
        <input value={filter} onChange={(e) => setFilter(e.target.value)} placeholder={`Filter House ${house}'s questions`} className="min-w-0 flex-1 rounded-xl border border-black/15 bg-white px-3 py-2 text-sm dark:border-white/15 dark:bg-white/5" />
        <button type="button" onClick={() => onPick(general.setup)} className="btn-secondary">
          Ask about House {house} in general
        </button>
      </div>
      <div className="max-h-[32rem] space-y-2 overflow-y-auto pr-1">
        {shown.map((h) => (
          <ResultButton key={h.entry.id} hit={h} stems={stems} active={false} onHover={() => {}} onPick={() => onPick(h.entry.setup)} />
        ))}
      </div>
    </div>
  );
}
