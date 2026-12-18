import { NOTES_QUESTIONS } from "@/lib/data/notes-questions";
import { runProcedure } from "@/lib/engines/procedures";
import ProcedureSessionTool from "@/components/ProcedureSessionTool";
import type { PrashnaChart } from "@/lib/types";

export const COVERAGE_LABEL = {
  FULL: "Complete rule from the sources",
  PARTIAL: "Partly defined in the sources",
  DERIVED: "Derived from the sources' general rules",
} as const;
/** Result of the notes' guided procedure for the picked question (5-step check, technique tables, house counts, ...). */
export default function GuidedProcedurePanel({ questionKey, chart }: { questionKey: string; chart: PrashnaChart }) {
  const [house, no] = questionKey.split(".").map(Number);
  const q = NOTES_QUESTIONS.find((x) => x.house === house && x.no === no);
  const r = q ? runProcedure(q, chart) : null;
  if (!q || !r) return null;
  return (
    <div className="rounded border border-[#3b4a6b]/30 bg-[#3b4a6b]/5 p-4 dark:border-[#93a6d8]/30 dark:bg-[#93a6d8]/10">
      <h3 className="text-xs uppercase tracking-wide text-black/50 dark:text-white/50">Guided procedure: {r.title}</h3>
      <p className="mt-1 text-base font-semibold">{r.headline}</p>
      <ul className="mt-2 space-y-1 text-sm text-black/70 dark:text-white/70">
        {r.lines.map((l, i) => (
          <li key={i}>{l}</li>
        ))}
      </ul>
      <p className="mt-2 text-[11px] uppercase tracking-wide text-black/40 dark:text-white/40">
        {COVERAGE_LABEL[r.coverage]}
      </p>
      {r.coverageNote && <p className="mt-1 text-xs italic text-black/50 dark:text-white/50">{r.coverageNote}</p>}
      {r.session && <ProcedureSessionTool session={r.session} chart={chart} />}
    </div>
  );
}
