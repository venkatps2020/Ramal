"use client";
import { useState } from "react";
import { FIGURES } from "@/lib/data/figures";
import type { FourIds } from "@/lib/engines/casting";
import CastInputs from "@/components/CastInputs";
import DiceEntry from "@/components/DiceEntry";

type Method = "CARDS" | "DICE" | "NUMBERS" | "DIGITS" | "CIRCLES";
const METHODS: Array<[Method, string]> = [
  ["CARDS", "16 cards"],
  ["DICE", "Dice marks"],
  ["NUMBERS", "4 numbers"],
  ["DIGITS", "16 numbers (odd/even)"],
  ["CIRCLES", "Circle zero counts"],
];

/** Entry for one further cast inside a multi-cast session. Same methods as the main form; Card 1 at the right. */
export default function NextCastEntry({
  onAdd,
  buttonLabel = "Record this cast",
  resetAfter = false,
}: {
  onAdd: (ids: FourIds) => void;
  buttonLabel?: string;
  /** Blank the boxes once a cast is recorded, ready for the next one. */
  resetAfter?: boolean;
}) {
  const [method, setMethod] = useState<Method>("CARDS");
  // Every box starts blank: nothing counts until the person has chosen it.
  const [ids, setIds] = useState<FourIds>([1, 2, 3, 4]);
  const [entered, setEntered] = useState([false, false, false, false]);
  const [round, setRound] = useState(0);
  const done = entered.every(Boolean);
  const mark = (i: number) => setEntered((prev) => prev.map((x, j) => x || j === i));
  const setAt = (i: number, id: number) => {
    setIds((prev) => prev.map((x, j) => (j === i ? id : x)) as FourIds);
    mark(i);
  };
  const useAll = (next: FourIds) => {
    setIds(next);
    setEntered([true, true, true, true]);
  };
  function add() {
    onAdd(ids);
    if (resetAfter) {
      setEntered([false, false, false, false]);
      setRound((n) => n + 1);
    }
  }
  return (
    <div className="space-y-2 rounded-lg border border-black/10 p-3 dark:border-white/10">
      <div className="flex flex-wrap gap-1.5">
        {METHODS.map(([m, label]) => (
          <button
            key={m}
            type="button"
            aria-pressed={method === m}
            onClick={() => setMethod(m)}
            className={`rounded-lg border px-2 py-1 text-xs ${
              method === m ? "border-indigo-600 bg-indigo-600 text-white shadow-sm dark:border-indigo-400 dark:bg-indigo-500 dark:text-white" : "border-black/15 bg-white hover:border-indigo-300 hover:bg-indigo-50 dark:border-white/15 dark:bg-white/5 dark:hover:bg-white/10"
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      {method === "CARDS" && (
        <div className="grid grid-cols-1 gap-2 min-[420px]:grid-cols-2 sm:grid-cols-4">
          {[3, 2, 1, 0].map((i) => (
            <label key={i} className="text-xs uppercase tracking-wide text-black/50 dark:text-white/50">
              Card {i + 1} (House {i + 1})
              <select
                aria-label={`Next cast card ${i + 1}`}
                value={entered[i] ? ids[i] : ""}
                onChange={(e) => setAt(i, Number(e.target.value))}
                className="mt-0.5 w-full rounded-lg border border-black/15 bg-transparent px-1 py-1 text-sm normal-case tracking-normal text-current dark:border-white/15"
              >
                <option value="" disabled>
                  Choose...
                </option>
                {FIGURES.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.id} -- {f.sourceName}
                  </option>
                ))}
              </select>
            </label>
          ))}
        </div>
      )}
      {method === "DICE" && <DiceEntry key={round} ids={ids} onChange={setIds} entered={entered} onEntered={mark} />}
      {(method === "NUMBERS" || method === "DIGITS" || method === "CIRCLES") && <CastInputs key={round} mode={method} onUse={useAll} />}
      <div className="flex flex-wrap items-center gap-2 text-xs">
        <span className="text-black/50 dark:text-white/50">
          Cast, Card 4 to Card 1 (Card 1 at the right): {[3, 2, 1, 0].map((i) => (entered[i] ? `#${ids[i]}` : "--")).join(" ")}
        </span>
        <button type="button" disabled={!done} onClick={add} className="rounded-lg bg-[#4f46e5] px-3 py-1 font-medium text-white hover:bg-[#4338ca] disabled:cursor-not-allowed disabled:opacity-40">
          {buttonLabel}
        </button>
      </div>
    </div>
  );
}
