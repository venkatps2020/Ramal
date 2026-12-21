import { runScenario, scenarioAt } from "@/lib/engines/scenario";
import Explain from "@/components/Explain";
import { explainFormulaHouses } from "@/lib/explain";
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
    <div className="space-y-3 card-accent">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">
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
      <Explain
        lines={[`Rule from the notes: ${r.rule}`, `Final house: ${r.finalColumn}`, ...explainFormulaHouses(chart, r.primary.formula), `Read as ${type === "AGAM" ? "Agam (a Rekha on top is Yes)" : "Nirgam (a Bindu on top is Yes)"}; the same figure in the queried house is Sthan Bali.`]}
        label="How was this worked out?"
      />
      {r.witnesses.length > 0 && (
        <div>
          <h4 className="text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">Witness houses</h4>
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
        <div key={i} className="rounded-lg border border-black/10 p-3 dark:border-white/10">
          <h4 className="text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">{sec.title}</h4>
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
