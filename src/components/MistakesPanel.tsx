"use client";

import { useState } from "react";
import { allPairQuestions } from "@/lib/pairs-quiz";
import { REAL_MISSED_KEY } from "@/lib/study";
import { mistakes, type Mistake } from "@/lib/mistakes";
import { load, PAIRS_MISSED_KEY, save, type MissedList } from "@/lib/study-store";

const chip = "rounded-full px-3 py-1 text-sm ring-1 ring-black/10 dark:ring-white/15";
const read = () => ({ real: load<MissedList>(REAL_MISSED_KEY), pairs: load<MissedList>(PAIRS_MISSED_KEY) });

/** Everything still marked as missed in Real questions and the Pairs quiz, in one list to revise. */
export default function MistakesPanel() {
  const [lists, setLists] = useState(read);
  const [shown, setShown] = useState<string[]>([]);
  const rows = mistakes(lists.real, lists.pairs, allPairQuestions());

  const remove = (row: Mistake) => {
    const list = { ...lists[row.from] };
    delete list[row.key];
    save(row.from === "real" ? REAL_MISSED_KEY : PAIRS_MISSED_KEY, list);
    setLists({ ...lists, [row.from]: list });
  };

  if (rows.length === 0)
    return (
      <p className="text-sm" data-testid="mistakes">
        No mistakes waiting. Questions you miss in Real questions or the Pairs quiz are listed here.
      </p>
    );
  return (
    <div className="space-y-3" data-testid="mistakes">
      <p className="text-sm text-black/70 dark:text-white/70">
        {rows.length} to revise. Say the house to yourself, then check. A question leaves the list once you answer it right twice in its quiz, or when you remove it.
      </p>
      <button type="button" className={`${chip} underline`} onClick={() => setShown(shown.length === rows.length ? [] : rows.map((r) => r.id))}>
        {shown.length === rows.length ? "Hide all answers" : "Show all answers"}
      </button>
      <ol className="space-y-2">
        {rows.map((r) => (
          <li key={r.id} className="space-y-1 rounded-xl p-3 ring-1 ring-black/10 dark:ring-white/15">
            <p className="text-base font-semibold">{r.text}</p>
            {shown.includes(r.id) && (
              <div className="text-sm">
                <p className="font-bold text-indigo-700 dark:text-indigo-300">House {r.houses.join(" or ")}</p>
                {r.why && <p>{r.why}</p>}
              </div>
            )}
            <div className="flex flex-wrap gap-2">
              {!shown.includes(r.id) && (
                <button type="button" className={chip} onClick={() => setShown([...shown, r.id])}>
                  Show house
                </button>
              )}
              <button type="button" className={`${chip} underline`} aria-label={`Remove: ${r.text}`} onClick={() => remove(r)}>
                Remove
              </button>
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
