"use client";
import { useState } from "react";

/** Collapsed "How was this worked out?" block. Lines starting with two spaces are shown indented. */
export default function Explain({ lines, label = "How was this worked out?" }: { lines: string[]; label?: string }) {
  const [open, setOpen] = useState(false);
  if (lines.length === 0) return null;
  return (
    <div className="mt-1">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-100 transition hover:bg-indigo-100 dark:bg-indigo-400/10 dark:text-indigo-200 dark:ring-indigo-400/20 print:hidden"
      >
        {open ? "Hide explanation" : label}
      </button>
      <ul className={`mt-1 space-y-0.5 text-xs text-black/65 dark:text-white/65 ${open ? "" : "hidden print:block"}`}>
        {lines.map((l, i) => (
          <li key={i} className={l.startsWith("  ") ? "pl-4 font-mono" : ""}>
            {l.trim()}
          </li>
        ))}
      </ul>
    </div>
  );
}
