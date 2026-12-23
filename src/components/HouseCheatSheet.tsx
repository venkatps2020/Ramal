"use client";

import { useEffect, useRef, useState } from "react";
import { CHEAT_SHEET } from "@/lib/data/house-pages";
import { HOUSE_FAMILIES, HOUSE_RECALL, type HouseRecall } from "@/lib/data/cheat-sheet-recall";
import { plainCheatRows } from "@/lib/plain-wording";
import HouseQuizPanel from "@/components/HouseQuizPanel";
import PairsQuizPanel from "@/components/PairsQuizPanel";
import DontMixUp from "@/components/DontMixUp";
import Underlined from "@/components/Underlined";
import { load, save, MY_WORDS_KEY } from "@/lib/study-store";
import DailyFivePanel from "@/components/DailyFivePanel";
import ReverseQuizPanel from "@/components/ReverseQuizPanel";
import RealQuestionPanel from "@/components/RealQuestionPanel";
import PrintSheet from "@/components/PrintSheet";
import ProgressPanel from "@/components/ProgressPanel";
import MemoryStories from "@/components/MemoryStories";
import { CARD_STORIES } from "@/lib/data/house-stories";

const table = CHEAT_SHEET.find((b) => b.kind === "table");
const ROWS = table && table.kind === "table" ? plainCheatRows(table.rows).slice(1) : [];

const LEARN = [["stories", "Stories"], ["mix", "Don't mix up"], ["print", "Print sheet"]] as const;
const PRACTISE = [["daily", "Daily five"], ["quiz", "Quiz"], ["pairs", "Pairs quiz"], ["reverse", "Reverse quiz"], ["real", "Real questions"], ["progress", "My progress"]] as const;
type Mode = (typeof LEARN | typeof PRACTISE)[number][0];

const chip = "rounded-full px-3 py-1 text-sm ring-1 ring-black/10 dark:ring-white/15";

interface CardProps {
  r: HouseRecall;
  hidden: boolean;
  onReveal: () => void;
  word: string;
  onWord: (word: string) => void;
}

function HouseCard({ r, hidden, onReveal, word, onWord }: CardProps) {
  const row = ROWS.find((x) => Number(x[0]) === r.house) ?? [];
  const witness = r.house > 12;
  const story = CARD_STORIES[r.house - 1];
  return (
    <div className={`rounded-xl p-3 ring-1 ring-black/10 dark:ring-white/15 ${witness ? "bg-emerald-50/60 dark:bg-emerald-400/5" : ""}`}>
      <p className="text-xs text-black/55 dark:text-white/55">
        House {r.house} &middot; {(row[1] ?? "").replace(/\s*\(.*\)/, "")}
        {" "}&middot; {row[4]}
      </p>
      <p className="mt-1 text-base font-bold text-indigo-700 dark:text-indigo-300">
        <span className="mr-2 text-3xl align-middle" aria-hidden>
          {story.picture}
        </span>
        {r.hook}
      </p>
      <label className="mt-1 flex items-center gap-2 text-xs text-black/55 dark:text-white/55">
        My word
        <input
          type="text"
          value={word}
          maxLength={40}
          placeholder="type your own"
          aria-label={`My word for House ${r.house}`}
          onChange={(e) => onWord(e.target.value)}
          className="min-w-0 flex-1 rounded-lg bg-transparent px-2 py-1 text-sm font-semibold text-black ring-1 ring-black/15 dark:text-white dark:ring-white/20"
        />
      </label>
      {hidden ? (
        <button type="button" onClick={onReveal} className={`mt-2 ${chip}`}>
          Say the topics, then tap to check
        </button>
      ) : (
        <>
          <p className="mt-2 text-sm leading-relaxed"><Underlined text={story.tale} /></p>
          <ul className="mt-2 list-disc space-y-0.5 pl-5 text-sm">
            {r.topics.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
          <p className="mt-2 text-xs text-black/60 dark:text-white/60">
            Body: {r.body}
            {!witness && <> &middot; Confirmed by House {HOUSE_FAMILIES.find((f) => f.houses.includes(r.house))?.witness}</>}
          </p>
          {r.dontMix && <p className="mt-1 text-xs font-medium text-amber-700 dark:text-amber-300">Don&apos;t mix up: {r.dontMix}</p>}
        </>
      )}
    </div>
  );
}

/** One-page quick reference for all 16 houses, built to be memorised: a hook word, topics, and a self-test. */
export default function HouseCheatSheet() {
  const [byNumber, setByNumber] = useState(false);
  const [test, setTest] = useState(false);
  const [revealed, setRevealed] = useState<number[]>([]);
  const [other, setOther] = useState<Mode | null>(null);

  const [words, setWords] = useState<Record<number, string>>({});
  // Read after mounting: the server-rendered page has no saved words.
  useEffect(() => setWords(load<Record<number, string>>(MY_WORDS_KEY)), []);
  const setWord = (house: number, word: string) =>
    setWords((old) => {
      const next = { ...old, [house]: word };
      save(MY_WORDS_KEY, next);
      return next;
    });

  const root = useRef<HTMLDetailsElement>(null);
  // The home page's "Daily five" card links here with ?study=daily.
  useEffect(() => {
    if (new URLSearchParams(window.location.search).get("study") !== "daily") return;
    setOther("daily");
    root.current?.scrollIntoView();
  }, []);
  const modeButtons = (modes: typeof LEARN | typeof PRACTISE) =>
    modes.map(([key, label]) => (
      <button key={key} type="button" className={toggle(other === key)} aria-pressed={other === key} onClick={() => setOther(other === key ? null : key)}>
        {label}
      </button>
    ));

  const cards = (houses: number[]) => (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
      {houses.map((h) => (
        <HouseCard key={h} r={HOUSE_RECALL[h - 1]} hidden={test && !revealed.includes(h)} onReveal={() => setRevealed((v) => [...v, h])} word={words[h] ?? ""} onWord={(w) => setWord(h, w)} />
      ))}
    </div>
  );
  const toggle = (on: boolean) => `${chip} ${on ? "bg-indigo-600 text-white" : ""}`;

  return (
    <details open ref={root} className="group space-y-3" data-testid="house-cheat-sheet">
      <summary className="section-title cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden">
        <span className="mr-2 inline-block text-indigo-600 transition-transform group-open:rotate-90 dark:text-indigo-300" aria-hidden>
          &#9656;
        </span>
        Quick cheat sheet: all 16 houses at a glance
        <span className="ml-2 text-xs font-normal text-black/50 dark:text-white/50 group-open:hidden">(tap to show)</span>
        <span className="ml-2 hidden text-xs font-normal text-black/50 dark:text-white/50 group-open:inline">(tap to hide)</span>
      </summary>
      {!other && (
      <ul className="mt-2 max-w-prose list-disc space-y-1 pl-5 text-sm text-black/70 dark:text-white/70">
        <li>Houses 1-12 are areas of life. Houses 13-16 are witnesses that confirm them.</li>
        <li>Four families, stepping by 4: 1-5-9, 2-6-10, 3-7-11, 4-8-12. Each has its own witness (13, 14, 15, 16).</li>
        <li>Body: mostly runs from head (1) down to feet (12). Two break the order: feet also at 5, eyes at 9.</li>
      </ul>
      )}
      <div className="flex flex-wrap gap-2">
        <button type="button" className={toggle(!other && !byNumber)} aria-pressed={!other && !byNumber} onClick={() => { setOther(null); setByNumber(false); }}>
          By family
        </button>
        <button type="button" className={toggle(!other && byNumber)} aria-pressed={!other && byNumber} onClick={() => { setOther(null); setByNumber(true); }}>
          By number
        </button>
        <button type="button" className={toggle(!other && test)} aria-pressed={!other && test} onClick={() => { setTest(other !== null || !test); setOther(null); setRevealed([]); }}>
          Test myself
        </button>
        {modeButtons(LEARN)}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-sm font-semibold">Practise:</span>
        {modeButtons(PRACTISE)}
      </div>
      {other === "stories" ? (
        <MemoryStories />
      ) : other === "mix" ? (
        <DontMixUp />
      ) : other === "print" ? (
        <PrintSheet words={words} />
      ) : other === "daily" ? (
        <DailyFivePanel />
      ) : other === "quiz" ? (
        <HouseQuizPanel />
      ) : other === "pairs" ? (
        <PairsQuizPanel />
      ) : other === "reverse" ? (
        <ReverseQuizPanel />
      ) : other === "real" ? (
        <RealQuestionPanel />
      ) : other === "progress" ? (
        <ProgressPanel />
      ) : byNumber
        ? cards(HOUSE_RECALL.map((r) => r.house))
        : HOUSE_FAMILIES.map((f) => (
            <section key={f.name} className="space-y-2">
              <h3 className="text-sm font-semibold">
                {f.name} family: {f.idea}
                <span className="font-normal text-black/55 dark:text-white/55"> (Houses {f.houses.join(", ")}, checked by {f.witness})</span>
              </h3>
              {cards([...f.houses, f.witness])}
            </section>
          ))}
    </details>
  );
}
