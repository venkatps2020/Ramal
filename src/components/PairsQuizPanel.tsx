"use client";

import { useState } from "react";
import { recordResults } from "@/lib/progress";
import { makePairsQuiz } from "@/lib/pairs-quiz";
import { load, save, updateMissed, PAIRS_MISSED_KEY, type MissedList } from "@/lib/study-store";

const chip = "rounded-full px-3 py-1 text-sm ring-1 ring-black/10 dark:ring-white/15";

/** "Which house?" questions on look-alike topics, with a score at the end. */
export default function PairsQuizPanel({ count, onDone }: { count?: number; onDone?: () => void }) {
  const [missed, setMissed] = useState(() => load<MissedList>(PAIRS_MISSED_KEY));
  // The list as it stood when this quiz was made, for the "Missed before" labels.
  const [before, setBefore] = useState(missed);
  const [questions, setQuestions] = useState(() => makePairsQuiz(Math.random, Object.keys(missed), count));
  const [picks, setPicks] = useState<Record<number, number>>({});
  const [done, setDone] = useState(false);

  const answered = Object.keys(picks).length;
  const score = questions.filter((q, i) => picks[i] === q.answer).length;
  const remember = (list: MissedList) => {
    save(PAIRS_MISSED_KEY, list);
    setMissed(list);
  };
  const submit = () => {
    remember(updateMissed(missed, questions.map((q, i) => ({ key: q.text, text: q.text, right: picks[i] === q.answer }))));
    recordResults(questions.map((q, i) => ({ house: q.answer, right: picks[i] === q.answer })));
    setDone(true);
    onDone?.();
  };
  const forget = () => {
    remember({});
    setBefore({});
  };
  const restart = () => {
    setBefore(missed);
    setQuestions(makePairsQuiz(Math.random, Object.keys(missed), count));
    setPicks({});
    setDone(false);
  };

  return (
    <div className="space-y-3" data-testid="pairs-quiz">
      <p className="text-sm text-black/70 dark:text-white/70">
        Which house? The choices are the houses most often mixed up for that topic.
      </p>
      {Object.keys(missed).length > 0 && (
        <p className="text-xs text-amber-700 dark:text-amber-300">
          To practise again: {Object.keys(missed).length}. Each one leaves the list after two right answers.{" "}
          <button type="button" className="underline" onClick={forget}>
            Clear the list
          </button>
        </p>
      )}
      <ol className="grid gap-3 md:grid-cols-2">
        {questions.map((q, i) => (
          <li key={q.text} className="rounded-xl p-3 ring-1 ring-black/10 dark:ring-white/15">
            <p className="text-sm font-medium">
              {i + 1}. {q.text}
              {before[q.text] && <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800 dark:bg-amber-400/20 dark:text-amber-200">Missed before</span>}
            </p>
            <div className="mt-2 flex flex-wrap gap-2" role="group" aria-label={q.text}>
              {q.choices.map((h) => (
                <button
                  key={h}
                  type="button"
                  disabled={done}
                  aria-pressed={picks[i] === h}
                  className={`${chip} ${picks[i] === h ? "bg-indigo-600 text-white" : ""}`}
                  onClick={() => setPicks((p) => ({ ...p, [i]: h }))}
                >
                  House {h}
                </button>
              ))}
            </div>
            {done && (
              <p className={`mt-1 text-xs ${picks[i] === q.answer ? "text-emerald-700 dark:text-emerald-300" : "text-red-700 dark:text-red-300"}`}>
                {picks[i] === q.answer ? "\u2713 Correct" : `\u2717 ${picks[i] ? "Wrong" : "Not answered"}. Correct answer: House ${q.answer}`}
                {q.detail && <span className="block text-black/60 dark:text-white/60">{q.detail}</span>}
              </p>
            )}
          </li>
        ))}
      </ol>
      {done && (
        <p className="text-base font-bold" role="status">
          Your score: {score} out of {questions.length}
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
        {!done && <span className="text-xs text-black/55 dark:text-white/55">{answered} of {questions.length} answered</span>}
      </div>
    </div>
  );
}
