"use client";

import { useState } from "react";
import { recordResults } from "@/lib/progress";
import { makeReverseRound, REVERSE_MISSED_KEY } from "@/lib/study";
import { load, save, updateMissed, type MissedList } from "@/lib/study-store";

const chip = "rounded-full px-3 py-1 text-sm ring-1 ring-black/10 dark:ring-white/15";

/** The quiz the other way round: here is a house, tick every topic that belongs to it. */
export default function ReverseQuizPanel() {
  const [missed, setMissed] = useState(() => load<MissedList>(REVERSE_MISSED_KEY));
  const [round, setRound] = useState(() => makeReverseRound(Math.random, Object.keys(missed).map(Number)));
  const [ticked, setTicked] = useState<string[]>([]);
  const [done, setDone] = useState(false);

  const correct = round.options.every((o) => o.right === ticked.includes(o.text));
  const submit = () => {
    const list = updateMissed(missed, [{ key: String(round.house), text: "", right: correct }]);
    save(REVERSE_MISSED_KEY, list);
    setMissed(list);
    recordResults([{ house: round.house, right: correct }]);
    setDone(true);
  };
  const next = () => {
    // Alternate: a missed house, then a fresh one.
    setRound(makeReverseRound(Math.random, Math.random() < 0.5 ? Object.keys(missed).map(Number) : [], round.house));
    setTicked([]);
    setDone(false);
  };

  return (
    <div className="space-y-3" data-testid="reverse-quiz">
      <p className="text-base font-bold">House {round.house}: tick every topic that belongs to it.</p>
      <ul className="grid gap-2 sm:grid-cols-2">
        {round.options.map((o) => (
          <li key={o.text} className="rounded-xl p-2 ring-1 ring-black/10 dark:ring-white/15">
            <label className="flex items-center gap-3 text-sm">
              <input
                type="checkbox"
                className="h-5 w-5 accent-indigo-600"
                checked={ticked.includes(o.text)}
                disabled={done}
                onChange={() => setTicked((t) => (t.includes(o.text) ? t.filter((x) => x !== o.text) : [...t, o.text]))}
              />
              {o.text}
            </label>
            {done && (o.right || ticked.includes(o.text)) && (
              <p className={`mt-1 text-xs ${o.right && ticked.includes(o.text) ? "text-emerald-700 dark:text-emerald-300" : "text-red-700 dark:text-red-300"}`}>
                {o.right ? (ticked.includes(o.text) ? "\u2713 Correct" : "\u2717 Missed: this belongs") : "\u2717 This does not belong"}
              </p>
            )}
          </li>
        ))}
      </ul>
      {done && (
        <p className="text-base font-bold" role="status">
          {correct ? "All correct." : "Not quite. This house will come back."}
        </p>
      )}
      <div className="flex flex-wrap gap-2">
        {!done && (
          <button type="button" className={`${chip} bg-indigo-600 text-white disabled:opacity-40`} disabled={ticked.length === 0} onClick={submit}>
            Submit
          </button>
        )}
        <button type="button" className={chip} onClick={next}>
          Next house
        </button>
      </div>
    </div>
  );
}
