"use client";
import { useState } from "react";
import Explain from "@/components/Explain";
import { explainChainSteps } from "@/lib/explain";
import { resolveChain } from "@/lib/engines/chaining";
import { BASE_RELATIVES } from "@/lib/relative-houses";

/** Relationship chaining (notes section 9.2): Start + N - 1 per step, wrapping at 16; House 1 is added at the end. */
export default function ChainCalculator({ onUse }: { onUse: (finalHouse: number, description: string) => void }) {
  const [open, setOpen] = useState(false);
  const [start, setStart] = useState(10);
  const [steps, setSteps] = useState<number[]>([]);
  const [pick, setPick] = useState(BASE_RELATIVES[0]?.house ?? 4);
  const chain = resolveChain(start, steps);
  const labelFor = (house: number) => BASE_RELATIVES.find((r) => r.house === house)?.relation ?? `+${house}`;
  const description = `${start}${steps.map((n, i) => ` -> ${chain.path[i + 1]} (${labelFor(n)} +${n})`).join("")}`;
  return (
    <div className="rounded-lg border border-black/10 p-3 dark:border-white/10">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-100 transition hover:bg-indigo-100 dark:bg-indigo-400/10 dark:text-indigo-200 dark:ring-indigo-400/20"
      >
        {open ? "Hide relationship chaining" : "Relationship chaining (e.g. father's brother's marriage)"}
      </button>
      {open && (
        <div className="mt-3 space-y-3 text-sm">
          <p className="text-xs text-black/50 dark:text-white/50">
            Start at the topic&apos;s house, then add each relative. Moving N houses ahead is Start + N - 1 (the starting
            house is counted), wrapping around 16; House 1 is added at the end.
          </p>
          <div className="flex flex-wrap items-end gap-3">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">Start house</label>
              <select
                value={start}
                onChange={(e) => setStart(Number(e.target.value))}
                className="mt-1 rounded-lg border border-black/15 bg-transparent px-2 py-1 dark:border-white/15"
              >
                {Array.from({ length: 16 }, (_, i) => i + 1).map((h) => (
                  <option key={h} value={h}>
                    House {h}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">Add relative</label>
              <select
                value={pick}
                onChange={(e) => setPick(Number(e.target.value))}
                className="mt-1 max-w-[16rem] rounded-lg border border-black/15 bg-transparent px-2 py-1 dark:border-white/15"
              >
                {BASE_RELATIVES.map((r) => (
                  <option key={r.relation} value={r.house}>
                    {r.relation} (+{r.house})
                  </option>
                ))}
              </select>
            </div>
            <button
              type="button"
              onClick={() => steps.length < 8 && setSteps([...steps, pick])}
              className="rounded-lg border border-black/15 px-3 py-1 text-xs uppercase tracking-wide dark:border-white/15"
            >
              Add step
            </button>
            <button
              type="button"
              onClick={() => setSteps(steps.slice(0, -1))}
              disabled={steps.length === 0}
              className="rounded-lg border border-black/15 px-3 py-1 text-xs uppercase tracking-wide disabled:opacity-40 dark:border-white/15"
            >
              Undo
            </button>
          </div>
          <p className="font-mono text-xs">{description}</p>
          {steps.length > 0 && <Explain lines={explainChainSteps(chain.path, steps, chain.final)} label="How was this counted?" />}
          <button
            type="button"
            onClick={() => onUse(chain.final, `Chain ${description}, then + House 1`)}
            className="rounded-lg bg-[#4f46e5] px-3 py-1.5 text-xs font-medium text-white hover:bg-[#4338ca]"
          >
            Use House {chain.final} (+ House 1)
          </button>
        </div>
      )}
    </div>
  );
}
