"use client";

import { useState } from "react";
import { makePairsQuiz } from "@/lib/pairs-quiz";

const chip = "rounded-full px-3 py-1 text-sm ring-1 ring-black/10 dark:ring-white/15";

/** Ten "which house?" questions on look-alike topics, with a score at the end. */
export default function PairsQuizPanel() {
  const [questions, setQuestions] = useState(() => makePairsQuiz());
  const [picks, setPicks] = useState<Record<number, number>>({});
  const [done, setDone] = useState(false);

  const answered = Object.keys(picks).length;
  const score = questions.filter((q, i) => picks[i] === q.answer).length;
  const restart = () => {
    setQuestions(makePairsQuiz());
    setPicks({});
    setDone(false);
  };

  return (
    <div className="space-y-3" data-testid="pairs-quiz">
      <p className="text-sm text-black/70 dark:text-white/70">
        Which house? The choices are the houses most often mixed up for that topic.
      </p>
      <ol className="grid gap-3 md:grid-cols-2">
        {questions.map((q, i) => (
          <li key={q.text} className="rounded-xl p-3 ring-1 ring-black/10 dark:ring-white/15">
            <p className="text-sm font-medium">
              {i + 1}. {q.text}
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
          <button type="button" className={`${chip} bg-indigo-600 text-white disabled:opacity-40`} disabled={answered === 0} onClick={() => setDone(true)}>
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
