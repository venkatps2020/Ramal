import { runScenario, scenarioAt } from "@/lib/engines/scenario";
import ProcedureSessionTool from "@/components/ProcedureSessionTool";
import type { AgamNirgam, PrashnaChart } from "@/lib/types";

const QUALITY_STYLE = {
  Shubh: "text-emerald-700 dark:text-emerald-400",
  Ashubh: "text-red-700 dark:text-red-400",
  Medium: "text-black/60 dark:text-white/60",
} as const;

/** Full reading of a section 3.4 scenario: primary result, witness confirmations, alternative readings, special procedure. */
export default function ScenarioPanel({ index, chart, type }: { index: number; chart: PrashnaChart; type: AgamNirgam }) {
  const sc = scenarioAt(index);
  if (!sc) return null;
  const r = runScenario(index, chart, { type });
  return (
    <div className="space-y-3 rounded border border-[#3b4a6b]/30 bg-[#3b4a6b]/5 p-4 dark:border-[#93a6d8]/30 dark:bg-[#93a6d8]/10">
      <h3 className="text-xs uppercase tracking-wide text-black/50 dark:text-white/50">
        Scenario: House {sc.house} -- {sc.scenario}
      </h3>
      <dl className="grid gap-x-4 gap-y-1 text-sm sm:grid-cols-[8rem_1fr]">
        <dt className="text-black/50 dark:text-white/50">Rule</dt>
        <dd>{r.rule}</dd>
        <dt className="text-black/50 dark:text-white/50">Final house</dt>
        <dd>{r.finalColumn}</dd>
        <dt className="text-black/50 dark:text-white/50">Result</dt>
        <dd>
          <span className="font-semibold">{r.primary.status === "YES" ? "Yes" : "No"}</span> -- {r.primary.text}
        </dd>
        <dt className="text-black/50 dark:text-white/50">Framing</dt>
        <dd>
          {type === "AGAM" ? "Agam" : "Nirgam"} (default: {r.setup.typeBasis})
        </dd>
      </dl>
      {r.witnesses.length > 0 && (
        <div>
          <h4 className="text-xs uppercase tracking-wide text-black/50 dark:text-white/50">Witness houses</h4>
          <ul className="mt-1 space-y-1 text-sm">
            {r.witnesses.map((w) => (
              <li key={w.house}>
                House {w.house}: {w.label} --{" "}
                <span className={QUALITY_STYLE[w.quality]}>{w.text}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {r.sections.map((sec, i) => (
        <div key={i} className="rounded border border-black/10 p-3 dark:border-white/10">
          <h4 className="text-xs uppercase tracking-wide text-black/50 dark:text-white/50">{sec.title}</h4>
          <p className="mt-1 font-semibold">{sec.headline}</p>
          <ul className="mt-1 space-y-0.5 text-sm text-black/70 dark:text-white/70">
            {sec.lines.map((l, j) => (
              <li key={j}>{l}</li>
            ))}
          </ul>
          {sec.coverageNote && <p className="mt-1 text-xs italic text-black/50 dark:text-white/50">{sec.coverageNote}</p>}
          {sec.session && <ProcedureSessionTool session={sec.session} chart={chart} />}
        </div>
      ))}
    </div>
  );
}
