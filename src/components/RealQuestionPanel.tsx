"use client";

import { useState } from "react";
import { HOUSE_RECALL } from "@/lib/data/cheat-sheet-recall";
import { HOUSE_SUMMARY } from "@/lib/data/houses-summary";
import { PROGRESS_KEY, recordResults, weakHouses, type Progress } from "@/lib/progress";
import { isRightHouse, makeRealQuestion, REAL_MISSED_KEY, type RealQuestion, REAL_SEEN_KEY } from "@/lib/study";
import { load, save, updateMissed, type MissedList } from "@/lib/study-store";

const chip = "rounded-full px-3 py-1 text-sm ring-1 ring-black/10 dark:ring-white/15";
const ROUND = 10;
const loadSeen = () => load<{ keys?: string[] }>(REAL_SEEN_KEY).keys ?? [];

/** What a wrongly chosen house is really for. */
const uses = (house: number) => HOUSE_RECALL[house - 1].topics.slice(0, 3).join(", ").toLowerCase();

/** More about the right house, shown with each answer. */
function AboutHouse({ house }: { house: number }) {
  const summary = HOUSE_SUMMARY[house];
  return (
    <div className="mt-2 space-y-1 text-sm">
      <p>
        <span className="font-semibold">{summary.classicalName}.</span> Body part: {summary.bodyPart}.
      </p>
      <p>
        <span className="font-semibold">Covers:</span> {HOUSE_RECALL[house - 1].topics.join(", ")}.
      </p>
      <details>
        <summary className="cursor-pointer text-indigo-700 dark:text-indigo-300">More about House {house}</summary>
        <ul className="mt-1 list-disc space-y-0.5 pl-5">
          {summary.significations.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </details>
    </div>
  );
}

/** Rounds of ten questions as a client would ask them: pick the house, then review every answer. */
export default function RealQuestionPanel() {
  const [missed, setMissed] = useState(() => load<MissedList>(REAL_MISSED_KEY));
  const [weak, setWeak] = useState(() => weakHouses(load<Progress>(PROGRESS_KEY)));
  const [focus, setFocus] = useState(false);
  const [question, setQuestion] = useState(() => makeRealQuestion(Math.random, Object.keys(missed), [], undefined, loadSeen()));
  const [pick, setPick] = useState<number | null>(null);
  const [answers, setAnswers] = useState<{ question: RealQuestion; pick: number }[]>([]);
  const [finished, setFinished] = useState(false);

  const wrong = answers.filter((a) => !isRightHouse(a.question, a.pick));
  const draw = (asked: string[], focused: boolean) =>
    makeRealQuestion(Math.random, Object.keys(missed), asked, focused ? weak : undefined, loadSeen());

  const choose = (house: number) => {
    setPick(house);
    setAnswers((a) => [...a, { question, pick: house }]);
    const right = isRightHouse(question, house);
    const list = updateMissed(missed, [{ key: question.key, text: question.text, right }]);
    save(REAL_MISSED_KEY, list);
    setMissed(list);
    save(REAL_SEEN_KEY, { keys: [...loadSeen().filter((k) => k !== question.key), question.key] });
    recordResults([{ house: question.house, right }]);
    setWeak(weakHouses(load<Progress>(PROGRESS_KEY)));
  };
  const next = () => {
    if (answers.length >= ROUND) return setFinished(true);
    setQuestion(draw(answers.map((a) => a.question.key), focus));
    setPick(null);
  };
  const restart = (focused: boolean) => {
    setFocus(focused);
    setAnswers([]);
    setFinished(false);
    setPick(null);
    setQuestion(draw([], focused));
  };

  return (
    <div className="space-y-3" data-testid="real-questions">
      {weak.length > 0 && (
        <label className="flex items-center gap-2 text-sm">
          <input type="checkbox" className="h-4 w-4 accent-indigo-600" checked={focus} onChange={(e) => restart(e.target.checked)} />
          Only my weak houses ({weak.length}). Changing this starts a new round.
        </label>
      )}
      {finished ? (
        <div className="space-y-3">
          <p className="text-base font-bold" role="status">
            Round finished: {answers.length - wrong.length} out of {answers.length}.
          </p>
          <ol className="space-y-2 text-sm">
            {answers.map((a, i) => {
              const right = isRightHouse(a.question, a.pick);
              return (
                <li key={a.question.key} className={`rounded-xl p-3 ring-1 ${right ? "ring-emerald-600/40" : "ring-red-600/40"}`}>
                  <p className={`font-bold ${right ? "text-emerald-700 dark:text-emerald-300" : "text-red-700 dark:text-red-300"}`}>
                    {i + 1}. {right ? "\u2713 Correct" : "\u2717 Incorrect"}
                  </p>
                  <p className="font-semibold">{a.question.text}</p>
                  <p>
                    House {a.question.house}: {a.question.subject}. You chose {a.pick}.
                  </p>
                  <AboutHouse house={a.question.house} />
                </li>
              );
            })}
          </ol>
          <button type="button" className={`${chip} bg-indigo-600 text-white`} onClick={() => restart(focus)}>
            New round
          </button>
        </div>
      ) : (
        <>
          <p className="text-sm text-black/70 dark:text-white/70">
            Question {answers.length + (pick === null ? 1 : 0)} of {ROUND}. Which house would you read for it?
          </p>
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
            <div role="status">
              <p className="text-base font-bold">
                {isRightHouse(question, pick) ? "\u2713 Correct." : "\u2717 Not this one."} House {question.house}: {question.subject}.
                {question.also && ` Also accepted: House ${question.also.join(", ")}.`}
              </p>
              {!isRightHouse(question, pick) && (
                <p className="mt-1 text-sm text-black/60 dark:text-white/60">
                  You chose House {pick}, which is for {uses(pick)}.
                </p>
              )}
              <AboutHouse key={question.key} house={question.house} />
            </div>
          )}
          {pick !== null && (
            <button type="button" className={chip} onClick={next}>
              {answers.length >= ROUND ? "See my score" : "Next question"}
            </button>
          )}
        </>
      )}
    </div>
  );
}
