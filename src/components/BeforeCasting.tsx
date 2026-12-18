"use client";
import Link from "next/link";
import { useState } from "react";
import { GUIDE } from "@/lib/data/practitioner-guide";

/** Notes 1.1.2 and 2.3: what to observe before casting. Collapsed by default. */
export default function BeforeCasting() {
  const [open, setOpen] = useState(false);
  const b = GUIDE.beforeCasting;
  return (
    <div className="rounded-2xl bg-amber-50/70 p-3 ring-1 ring-amber-200 dark:bg-amber-400/10 dark:ring-amber-400/20">
      <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="flex w-full items-center justify-between gap-3 text-left">
        <span className="text-sm font-semibold text-amber-900 dark:text-amber-100">Before you cast: the notes&apos; rules for the reader</span>
        <span className="text-xs font-semibold text-amber-800 dark:text-amber-200">{open ? "Hide" : "Show"}</span>
      </button>
      {open && (
        <div className="mt-3 space-y-3 text-sm text-black/75 dark:text-white/75">
          <p>
            <span className="font-semibold">{b.golden.split(":")[0]}:</span> {b.golden.split(":").slice(1).join(":").trim()}
          </p>
          <p>
            <span className="font-semibold">3-6-9 invocation:</span> {b.invocation.charAt(0).toUpperCase() + b.invocation.slice(1)}
          </p>
          <div>
            <p className="font-semibold">The six ethical boundaries (notes 1.1.2)</p>
            <ul className="mt-1 space-y-1">
              {b.boundaries.map((x) => (
                <li key={x.rule}>
                  <span className="font-medium">{x.rule.replace(/^\d+\.\s*/, "")}:</span> {x.detail}
                </li>
              ))}
            </ul>
          </div>
          <Link href="/guide" className="inline-block text-xs font-semibold text-indigo-700 hover:underline dark:text-indigo-300">
            Read the full practitioner guide
          </Link>
        </div>
      )}
    </div>
  );
}
