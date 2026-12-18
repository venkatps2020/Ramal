// Streams `python3 scripts/oracle.py inqilab` into the REAL page pipeline (runPrediction with inqilab: true) and diffs
// the re-cast Mother Figures, all 16 re-cast places, the guard, the Yes/No, the result figure and the timing.
import readline from "node:readline";
import { runPrediction } from "../src/lib/engines/predict";
import type { AgamNirgam } from "../src/lib/types";

interface Rec {
  draw: [number, number, number, number];
  house: number;
  type: AgamNirgam;
  mothers: number[];
  chart: Record<string, string>;
  guardStatus: string;
  status: string;
  sthanBali?: boolean;
  resultFigure?: string;
  formulaHouses?: number[];
  totalDays?: number;
  totalMonths?: number;
  totalYears?: number;
}
let total = 0;
let mismatches = 0;
const samples: string[] = [];
const rl = readline.createInterface({ input: process.stdin, terminal: false });
rl.on("line", (line) => {
  if (!line.trim()) return;
  total++;
  const o: Rec = JSON.parse(line);
  const r = runPrediction({ draw: { figureIds: o.draw }, questionHouse: o.house, questionType: o.type, inqilab: true });
  const d: string[] = [];
  if (!r.inqilabApplied) d.push("inqilabApplied false");
  if (JSON.stringify(r.motherFigureIds) !== JSON.stringify(o.mothers)) d.push(`mothers ${r.motherFigureIds} != ${o.mothers}`);
  for (let p = 1; p <= 16; p++) if (!r.chart || r.chart[p].join("") !== o.chart[String(p)]) d.push(`place ${p}`);
  for (const s of r.inqilabSteps ?? []) if (r.chart![s.newHouse].join("") !== s.result.join("")) d.push(`step ${s.newHouse} result`);
  if (r.status !== o.status) d.push(`status ${r.status} != ${o.status}`);
  if (o.guardStatus === "OK" && r.resultFigure && r.timing) {
    if (r.sthanBali !== o.sthanBali) d.push("sthanBali");
    if (r.resultFigure!.join("") !== o.resultFigure) d.push("resultFigure");
    if (JSON.stringify(r.formulaHouses) !== JSON.stringify(o.formulaHouses)) d.push("formulaHouses");
    const t = r.timing;
    if (t.totalDays !== o.totalDays || t.totalMonths !== o.totalMonths || t.totalYears !== o.totalYears) d.push("timing");
  }
  if (d.length) {
    mismatches++;
    if (samples.length < 20) samples.push(`draw=${o.draw} house=${o.house} ${o.type}: ${d.join(", ")}`);
  }
  if (total % 500000 === 0) process.stderr.write(`...${total} Inqilab cases, ${mismatches} mismatches\n`);
});
rl.on("close", () => {
  console.log(`\n=== Inqilab oracle cross-check ===\nTotal cases: ${total}\nMismatches: ${mismatches}`);
  for (const s of samples) console.log("  " + s);
  if (mismatches) process.exitCode = 1;
  else console.log("PASS -- the Inqilab re-cast agrees between the independent Python oracle and the shipped pipeline.");
});
