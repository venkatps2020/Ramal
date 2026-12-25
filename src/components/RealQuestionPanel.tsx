"use client";

import { useState } from "react";
import { MixGroupCard } from "@/components/DontMixUp";
import { mixGroupFor } from "@/lib/house-finder";
import { lookAlikes } from "@/lib/look-alikes";
import { HOUSE_RECALL } from "@/lib/data/cheat-sheet-recall";
import { HOUSE_SUMMARY } from "@/lib/data/houses-summary";
import { PROGRESS_KEY, recordResults, weakHouses, type Progress } from "@/lib/progress";
import { isRightHouse, makeRealQuestion, REAL_MISSED_KEY, type RealQuestion, REAL_SEEN_KEY } from "@/lib/study";
import { load, save, updateMissed, type MissedList } from "@/lib/study-store";
import { shuffle } from "@/lib/house-quiz";

const chip = "rounded-full px-3 py-1 text-sm ring-1 ring-black/10 dark:ring-white/15";
const ROUND = 5;
const HOUSES = HOUSE_RECALL.slice(0, 12).map((r) => r.house);
const loadSeen = () => load<{ keys?: string[] }>(REAL_SEEN_KEY).keys ?? [];

/** What a wrongly chosen house is really for. */
const uses = (house: number) => HOUSE_RECALL[house - 1].topics.slice(0, 3).join(", ").toLowerCase();

/** The full list for the right house, closed until asked for. */
function AboutHouse({ house }: { house: number }) {
  const summary = HOUSE_SUMMARY[house];
  return (
    <div className="mt-2 text-sm">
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

/** Five questions at a time, as a client would ask them, from all houses, the ticked ones, or the weak ones. */
export default function RealQuestionPanel({ house }: { house?: number }) {
  // Coming from a house page: that house and the ones it is most often confused with.
  const preset = house ? [house, ...lookAlikes(house)].sort((a, b) => a - b) : [];
  const [missed, setMissed] = useState(() => load<MissedList>(REAL_MISSED_KEY));
  const [weak, setWeak] = useState(() => weakHouses(load<Progress>(PROGRESS_KEY)));
  const [mode, setMode] = useState<"all" | "ticked" | "weak">(preset.length ? "ticked" : "all");
  const [ticked, setTicked] = useState<number[]>(preset);

  const draw = (houses?: number[], inTurn = false) => {
    // Ticked houses are taken in turn, in a fresh order, so that as many as possible are asked.
    const order = inTurn && houses ? shuffle(houses, Math.random) : undefined;
    const round: RealQuestion[] = [];
    while (round.length < ROUND) {
      const from = order ? [order[round.length % order.length]] : houses;
      round.push(makeRealQuestion(Math.random, Object.keys(missed), round.map((q) => q.key), from, loadSeen()));
    }
    return order ? shuffle(round, Math.random) : round;
  };
  const [questions, setQuestions] = useState(() => (preset.length ? draw(preset, true) : draw()));
  const [picks, setPicks] = useState<Record<string, number>>({});

  const start = (houses?: number[], inTurn?: boolean) => {
    setQuestions(draw(houses, inTurn));
    setPicks({});
  };
  const chosen = mode === "ticked" ? ticked : mode === "weak" ? weak : undefined;
  // With a single house ticked every house is offered, otherwise the answer would be given away.
  const choices = mode === "ticked" && ticked.length > 1 ? ticked : HOUSES;
  const waiting = mode === "ticked" && ticked.length < 1;

  const selectMode = (next: "all" | "ticked" | "weak") => {
    setMode(next);
    if (next === "all") start();
    if (next === "weak") start(weak);
    if (next === "ticked" && ticked.length >= 1) start(ticked, true);
  };
  const toggleHouse = (house: number) => {
    const next = ticked.includes(house) ? ticked.filter((h) => h !== house) : [...ticked, house].sort((a, b) => a - b);
    setTicked(next);
    if (next.length >= 1) start(next, true);
  };
  const choose = (question: RealQuestion, house: number) => {
    setPicks((p) => ({ ...p, [question.key]: house }));
    const right = isRightHouse(question, house);
    const list = updateMissed(missed, [{ key: question.key, text: question.text, right }]);
    save(REAL_MISSED_KEY, list);
    setMissed(list);
    save(REAL_SEEN_KEY, { keys: [...loadSeen().filter((k) => k !== question.key), question.key] });
    recordResults([{ house: question.house, right }]);
    setWeak(weakHouses(load<Progress>(PROGRESS_KEY)));
  };

  const answered = questions.filter((q) => picks[q.key] !== undefined);
  const score = answered.filter((q) => isRightHouse(q, picks[q.key])).length;
  const modes = [["all", "All houses"], ["ticked", "Chosen houses"], ...(weak.length ? [["weak", `My weak houses (${weak.length})`]] : [])] as ["all" | "ticked" | "weak", string][];

  return (
    <div className="space-y-3" data-testid="real-questions">
      <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Which houses">
        <span className="text-sm font-semibold">Questions from:</span>
        {modes.map(([id, label]) => (
          <button key={id} type="button" aria-pressed={mode === id} className={`${chip} ${mode === id ? "bg-indigo-600 text-white" : ""}`} onClick={() => selectMode(id)}>
            {label}
          </button>
        ))}
      </div>
      {mode === "ticked" && (
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Tick the houses">
          <span className="text-sm">Tick one or more:</span>
          {HOUSES.map((h) => (
            <button key={h} type="button" aria-pressed={ticked.includes(h)} className={`${chip} ${ticked.includes(h) ? "bg-indigo-600 text-white" : ""}`} onClick={() => toggleHouse(h)}>
              {ticked.includes(h) ? `\u2713 ${h}` : h}
            </button>
          ))}
          {ticked.length > 0 && (
            <button type="button" className={`${chip} underline`} onClick={() => setTicked([])}>
              Clear
            </button>
          )}
        </div>
      )}
      {waiting ? (
        <p className="text-sm text-black/70 dark:text-white/70">Tick one or more houses to see the questions.</p>
      ) : (
        <>
          <p className="text-sm text-black/70 dark:text-white/70">Which house would you read for each question?</p>
          <ol className="space-y-3">
            {questions.map((question, i) => {
              const pick = picks[question.key] as number | undefined;
              const right = pick !== undefined && isRightHouse(question, pick);
              const mix = pick === undefined || right ? undefined : mixGroupFor(question.text, question.house, pick);
              return (
                <li key={question.key} className={`space-y-2 rounded-xl p-3 ring-1 ${pick === undefined ? "ring-black/10 dark:ring-white/15" : right ? "ring-emerald-600/40" : "ring-red-600/40"}`}>
                  <p className="text-base font-semibold">
                    {i + 1}. {question.text}
                  </p>
                  <div className="flex flex-wrap gap-2" role="group" aria-label={`Choose the house for question ${i + 1}`}>
                    {choices.map((h) => (
                      <button key={h} type="button" disabled={pick !== undefined} aria-pressed={pick === h} className={`${chip} ${pick === h ? "bg-indigo-600 text-white" : ""}`} onClick={() => choose(question, h)}>
                        {mode === "ticked" && ticked.length > 1 ? `House ${h}` : h}
                      </button>
                    ))}
                  </div>
                  {pick !== undefined && (
                    <div role="status">
                      <p className={`text-base font-bold ${right ? "text-emerald-700 dark:text-emerald-300" : "text-red-700 dark:text-red-300"}`}>
                        {right ? "\u2713 Correct." : "\u2717 Not this one."} House {question.house}: {question.subject}.
                        {question.also && ` Also accepted: House ${question.also.join(", ")}.`}
                      </p>
                      {!right && (
                        <p className="mt-1 text-sm text-black/60 dark:text-white/60">
                          You chose House {pick}, which is for {uses(pick)}.
                        </p>
                      )}
                      {mix && (
                        <div className="mt-2">
                          <p className="text-sm font-semibold">Don&apos;t mix up:</p>
                          <MixGroupCard group={mix} open />
                        </div>
                      )}
                      <p className="mt-1 text-sm">
                        <span className="font-semibold">Why:</span> {question.why}
                        {question.added && <span className="text-black/50 dark:text-white/50"> (Added study question.)</span>}
                      </p>
                      <AboutHouse house={question.house} />
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
          {answered.length === questions.length && (
            <p className="text-base font-bold" role="status">
              You got {score} out of {questions.length}.
            </p>
          )}
          <button type="button" className={`${chip} bg-indigo-600 text-white`} onClick={() => start(chosen, mode === "ticked")}>
            Next 5 questions
          </button>
        </>
      )}
    </div>
  );
}
