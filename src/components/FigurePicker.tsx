"use client";
import FigureGlyph from "@/components/FigureGlyph";
import { FIGURES } from "@/lib/data/figures";

/** Pick one figure: 16 tiles (glyph and name) and a random draw. */
export default function FigurePicker({ value, onChange, label = "Figure drawn" }: { value: number | null; onChange: (id: number) => void; label?: string }) {
  return (
    <div>
      <div className="flex items-center justify-between gap-3">
        <p className="field-label">{label}</p>
        <button type="button" className="btn-secondary" onClick={() => onChange(Math.floor(Math.random() * 16) + 1)}>
          Draw random
        </button>
      </div>
      <div className="mt-2 grid grid-cols-4 gap-2 sm:grid-cols-8">
        {FIGURES.map((f) => (
          <button
            key={f.id}
            type="button"
            aria-pressed={value === f.id}
            aria-label={`Figure ${f.id} ${f.sourceName}`}
            onClick={() => onChange(f.id)}
            className={`flex flex-col items-center gap-1 rounded-xl p-2 text-center ring-1 transition ${
              value === f.id ? "bg-indigo-600 text-white ring-indigo-600 shadow-md" : "bg-white text-indigo-700 ring-black/10 hover:ring-indigo-300 dark:bg-white/5 dark:text-indigo-200 dark:ring-white/10"
            }`}
          >
            <FigureGlyph pattern={f.pattern} />
            <span className={`text-[10px] font-semibold leading-tight ${value === f.id ? "text-white" : "text-black/70 dark:text-white/70"}`}>
              {f.id}. {f.sourceName}
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}
