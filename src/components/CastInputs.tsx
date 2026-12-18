"use client";
import { useMemo, useState } from "react";
import { castByCircles, castByLastDigits, castByNumbers, CIRCLE_DIVISORS, type FourIds } from "@/lib/engines/casting";
import { FIGURES } from "@/lib/data/figures";
import Explain from "@/components/Explain";
import { explainNumberMethod } from "@/lib/explain";

export type CastNumberMode = "NUMBERS" | "DIGITS" | "CIRCLES";
type Mode = CastNumberMode;

const MODES: Array<{ id: Mode; label: string; help: string }> = [
  { id: "NUMBERS", label: "4 numbers", help: "Four numbers (16-100) one per house; each is divided by 16. A multiple of 16 is Card 16." },
  { id: "DIGITS", label: "16 numbers", help: "Sixteen numbers, four per house. Only the last digit counts: odd = Bindu (0), even = Rekha (-)." },
  { id: "CIRCLES", label: "Circle zeros", help: "Zeros counted in four circles, divided by 4, 7, 12 and 16; remainder + 7 (minus 16 if above 16)." },
];

function parseNums(text: string): number[] {
  return text
    .split(/[\s,;]+/)
    .filter(Boolean)
    .map((t) => Number(t));
}

/** Notes section 2.3 methods 3-5 (arithmetic casting for remote clients). Cards (method 1) and dice (method 2) use the pickers above. */
export default function CastInputs({ mode, onUse }: { mode: CastNumberMode; onUse: (ids: FourIds) => void }) {
  const [text, setText] = useState("");
  const result = useMemo(() => {
    const nums = parseNums(text);
    if (nums.length === 0) return { ids: null as FourIds | null, error: "" };
    if (nums.some((n) => !Number.isFinite(n))) return { ids: null, error: "Enter numbers separated by spaces or commas." };
    try {
      if (mode === "NUMBERS") {
        if (nums.length !== 4) return { ids: null, error: "Enter exactly 4 numbers." };
        return { ids: castByNumbers(nums as [number, number, number, number]), error: "" };
      }
      if (mode === "DIGITS") {
        if (nums.length !== 16) return { ids: null, error: `Enter exactly 16 numbers (you have ${nums.length}).` };
        return { ids: castByLastDigits(nums), error: "" };
      }
      if (nums.length !== 4) return { ids: null, error: "Enter exactly 4 counts." };
      return { ids: castByCircles(nums as [number, number, number, number]), error: "" };
    } catch (e) {
      return { ids: null, error: e instanceof Error ? e.message : "Invalid input." };
    }
  }, [mode, text]);
  const help = MODES.find((m) => m.id === mode)!;
  return (
    <div className="space-y-2 text-sm">
      <p className="text-xs text-black/50 dark:text-white/50">
        {help.help}
        {mode === "CIRCLES" ? ` Divisors: ${CIRCLE_DIVISORS.join(", ")}.` : ""}
      </p>
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder={mode === "DIGITS" ? "16 numbers, e.g. 47 82 19 304 ..." : mode === "CIRCLES" ? "4 zero counts, e.g. 19 20 20 23" : "4 numbers, e.g. 25 17 19 66"}
        className="w-full rounded-lg border border-black/15 bg-transparent px-2 py-1.5 dark:border-white/15"
      />
      {result.error && <p className="text-xs text-red-700 dark:text-red-400">{result.error}</p>}
      {result.ids && (
        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {[3, 2, 1, 0].map((i) => ({ id: result.ids![i], i })).map(({ id, i }) => (
              <div key={i} className="rounded-lg border border-black/10 px-2 py-1 dark:border-white/10">
                <div className="text-[11px] uppercase tracking-wide text-black/50 dark:text-white/50">Card {i + 1} (House {i + 1})</div>
                <div className="font-medium">
                  Shakal #{id} {FIGURES.find((f) => f.id === id)!.sourceName}
                </div>
              </div>
            ))}
          </div>
          <Explain lines={explainNumberMethod(mode, parseNums(text))} label="How were these Shakals worked out?" />
          <button
            type="button"
            onClick={() => onUse(result.ids!)}
            className="rounded-lg bg-gradient-to-r from-indigo-600 to-violet-600 px-3 py-1 text-xs font-semibold text-white shadow-sm hover:brightness-110"
          >
            Use these figures
          </button>
        </div>
      )}
    </div>
  );
}
