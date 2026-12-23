"use client";

import { useState } from "react";
import { HOUSE_RECALL } from "@/lib/data/cheat-sheet-recall";
import { makeRealQuestion, REAL_MISSED_KEY } from "@/lib/study";
import { load, save, updateMissed, type MissedList } from "@/lib/study-store";

const chip = "rounded-full px-3 py-1 text-sm ring-1 ring-black/10 dark:ring-white/15";

/** A question as a client would ask it: pick the house, then check it against the app. */
export default function RealQuestionPanel() {
  const [missed, setMissed] = useState(() => load<MissedList>(REAL_MISSED_KEY));
  const [question, setQuestion] = useState(() => makeRealQuestion(Math.random, Object.keys(missed)));
  const [pick, setPick] = useState<number | null>(null);
  const [tally, setTally] = useState({ right: 0, asked: 0 });

  const choose = (house: number) => {
    setPick(house);
    const right = house === question.house;
    setTally((t) => ({ right: t.right + (right ? 1 : 0), asked: t.asked + 1 }));
    const list = updateMissed(missed, [{ key: question.key, text: question.text, right }]);
    save(REAL_MISSED_KEY, list);
    setMissed(list);
  };
  const next = () => {
    setQuestion(makeRealQuestion(Math.random, Object.keys(missed), question.key));
    setPick(null);
  };

  return (
    <div className="space-y-3" data-testid="real-questions">
      <p className="text-sm text-black/70 dark:text-white/70">Which house would you read for this question?</p>
      <p className="rounded-xl p-3 text-base font-semibold ring-1 ring-black/10 dark:ring-white/15">{question.text}</p>
      <div className="flex flex-wrap gap-2" role="group" aria-label="Choose the house">
        {HOUSE_RECALL.slice(0, 12).map((r) => (
          <button
            key={r.house}
            type="button"
            disabled={pick !== null}
            aria-pressed={pick === r.house}
            className={`${chip} ${pick === r.house ? "bg-indigo-600 text-white" : ""}`}
            onClick={() => choose(r.house)}
          >
            {r.house}
          </button>
        ))}
      </div>
      {pick !== null && (
        <p className="text-base font-bold" role="status">
          {pick === question.house ? "\u2713 Correct." : "\u2717 Not this one."} The app files it under House {question.house}: {HOUSE_RECALL[question.house - 1].hook}.
        </p>
      )}
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className={chip} onClick={next}>
          Next question
        </button>
        {tally.asked > 0 && <span className="text-xs text-black/55 dark:text-white/55">{tally.right} right out of {tally.asked} this time</span>}
      </div>
    </div>
  );
}
