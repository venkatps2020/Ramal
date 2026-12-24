import { displayNo, ALL_QUESTIONS } from "@/lib/data/all-questions";
import { runProcedure } from "@/lib/engines/procedures";
import Explain from "@/components/Explain";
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
  const q = ALL_QUESTIONS.find((x) => x.house === house && x.no === no);
  const r = q ? runProcedure(q, chart) : null;
  if (!q || !r) return null;
  return (
    <div className="card-accent">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">Guided procedure: {r.title}</h3>
      <p className="mt-1 text-base font-semibold">{r.headline}</p>
      <ul className="mt-2 space-y-1 text-sm text-black/70 dark:text-white/70">
        {r.lines.map((l, i) => (
          <li key={i}>{l}</li>
        ))}
      </ul>
      <Explain
        lines={[
          `Question ${q.house}.${displayNo(q)}: ${q.topic}.`,
          `Notes rule: ${q.rule}`,
          q.method === "DIRECT" ? `House ${q.house} is read directly (no House 1 added).` : `House ${q.house} is added to House 1 tier by tier (same symbols give Rekha, different give Bindu).`,
          ...(q.note ? [`Procedure: ${q.note}`] : []),
          "The lines above show the figures read and the table row applied.",
        ]}
        label="How was this worked out?"
      />
      <p className="mt-2 text-xs uppercase tracking-wide text-black/40 dark:text-white/40">
        {COVERAGE_LABEL[r.coverage]}
      </p>
      {r.coverageNote && <p className="mt-1 text-xs italic text-black/50 dark:text-white/50">{r.coverageNote}</p>}
      {r.session && <ProcedureSessionTool session={r.session} chart={chart} />}
    </div>
  );
}
