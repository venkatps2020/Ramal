"use client";

import { useState } from "react";
import { HOUSE_RECALL } from "@/lib/data/cheat-sheet-recall";
import { recordResults } from "@/lib/progress";
import { makeHouseQuiz } from "@/lib/house-quiz";
import { load, save, updateMissed, HOUSES_MISSED_KEY, MY_WORDS_KEY, type MissedList } from "@/lib/study-store";

const chip = "rounded-full px-3 py-1 text-sm ring-1 ring-black/10 dark:ring-white/15";
const box = "rounded-xl p-3 ring-1 ring-black/10 dark:ring-white/15";

/** Match the following: pick one option for each of Houses 1-12, then submit to see the correct answers. */
export default function HouseQuizPanel() {
  // Mounted only when "Quiz" is chosen, so every visit starts with a new random quiz.
  const [missed, setMissed] = useState(() => load<MissedList>(HOUSES_MISSED_KEY));
  const [before, setBefore] = useState(missed);
  const [quiz, setQuiz] = useState(() => makeHouseQuiz(Math.random, missed));
  const [words] = useState(() => load<Record<number, string>>(MY_WORDS_KEY));
  const [picks, setPicks] = useState<Record<number, string>>({});
  const [done, setDone] = useState(false);

  const answer = (house: number) => quiz.options.find((o) => o.house === house)!;
  const answered = Object.keys(picks).length;
  const score = quiz.houses.filter((h) => picks[h] === answer(h).letter).length;

  // An option can be used once: picking it again moves it from the earlier house.
  const pick = (house: number, letter: string) =>
    setPicks((old) => {
      const next = Object.fromEntries(Object.entries(old).filter(([h, l]) => l !== letter && Number(h) !== house));
      return letter ? { ...next, [house]: letter } : next;
    });
  const remember = (list: MissedList) => {
    save(HOUSES_MISSED_KEY, list);
    setMissed(list);
  };
  const submit = () => {
    const results = quiz.houses.map((h) => ({ key: String(h), text: answer(h).text, right: picks[h] === answer(h).letter }));
    remember(updateMissed(missed, results));
    recordResults(quiz.houses.map((h) => ({ house: h, right: picks[h] === answer(h).letter })));
    setDone(true);
  };
  const forget = () => {
    remember({});
    setBefore({});
  };
  const restart = () => {
    setBefore(missed);
    setQuiz(makeHouseQuiz(Math.random, missed));
    setPicks({});
    setDone(false);
  };

  return (
    <div className="space-y-3" data-testid="house-quiz">
      <p className="text-sm text-black/70 dark:text-white/70">
        Match the following: for each house, choose the one option (A to L) that belongs to it. Each option is used once.
      </p>
      {Object.keys(missed).length > 0 && (
        <p className="text-xs text-amber-700 dark:text-amber-300">
          To practise again: {Object.keys(missed).length}. Each one leaves the list after two right answers.{" "}
          <button type="button" className="underline" onClick={forget}>
            Clear the list
          </button>
        </p>
      )}
      <div className="grid gap-3 md:grid-cols-2">
        <div className={`space-y-2 ${box}`}>
          <h3 className="text-sm font-semibold">Houses</h3>
          {quiz.houses.map((h) => {
            const right = picks[h] === answer(h).letter;
            return (
              <div key={h}>
                <label className="flex items-center justify-between gap-3 text-sm">
                  <span className="font-medium">
                    House {h}
                    {before[h] && <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800 dark:bg-amber-400/20 dark:text-amber-200">Missed before</span>}
                  </span>
                  <select
                    className="w-28 rounded-lg bg-white px-2 py-1 ring-1 ring-black/20 dark:bg-neutral-900 dark:ring-white/25"
                    value={picks[h] ?? ""}
                    disabled={done}
                    onChange={(e) => pick(h, e.target.value)}
                  >
                    <option value="">Choose</option>
                    {quiz.options.map((o) => (
                      <option key={o.letter} value={o.letter}>
                        {o.letter}
                        {Object.values(picks).includes(o.letter) && picks[h] !== o.letter ? " (used)" : ""}
                      </option>
                    ))}
                  </select>
                </label>
                {done && (
                  <p className={`mt-1 text-xs ${right ? "text-emerald-700 dark:text-emerald-300" : "text-red-700 dark:text-red-300"}`}>
                    {right ? "\u2713 Correct" : `\u2717 ${picks[h] ? "Wrong" : "Not answered"}. Correct answer: ${answer(h).letter}. ${answer(h).text}`}
                  </p>
                )}
              </div>
            );
          })}
        </div>
        <div className={`space-y-2 ${box}`}>
          <h3 className="text-sm font-semibold">Options</h3>
          <ul className="space-y-2 text-sm">
            {quiz.options.map((o) => (
              <li key={o.letter}>
                <span className="font-bold text-indigo-700 dark:text-indigo-300">{o.letter}.</span> {o.text}
                {done && (
                  <span className="text-black/55 dark:text-white/55">
                    {" "}(House {o.house}: {HOUSE_RECALL[o.house - 1].hook}
                    {words[o.house] ? `, my word: ${words[o.house]}` : ""})
                  </span>
                )}
              </li>
            ))}
          </ul>
        </div>
      </div>
      {done && (
        <p className="text-base font-bold" role="status">
          Your score: {score} out of 12
        </p>
      )}
      <div className="flex flex-wrap items-center gap-2">
        {!done && (
          <button type="button" className={`${chip} bg-indigo-600 text-white disabled:opacity-40`} disabled={answered === 0} onClick={submit}>
            Submit
          </button>
        )}
        <button type="button" className={chip} onClick={restart}>
          New quiz
        </button>
        {!done && <span className="text-xs text-black/55 dark:text-white/55">{answered} of 12 answered</span>}
      </div>
    </div>
  );
}
