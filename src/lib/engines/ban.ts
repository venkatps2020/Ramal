// Amavasya / Purnima reading ban. Owner ruling 2026-12-18: follow the Final Ramal book (p. 98):
// "If Jamaat or Tariq comes in the 1st or 15th house, do not read the querent's question that day. Jamaat indicates
// Amavasya and Tariq indicates Purnima." (Notes 2.4 assigns them the other way round; not followed.)
import type { FigurePattern, PrashnaChart } from "@/lib/types";

export interface BanReason {
  place: 1 | 15;
  figureId: 4 | 16;
  figureName: "Jamaat" | "Tariq";
  symbols: "all four Rekhas (- - - -)" | "all four Bindus (0 0 0 0)";
  moonPhase: "Amavasya" | "Purnima";
}

const four = (p: FigurePattern) => p.every((s) => s === p[0]);

function reasonFor(place: 1 | 15, p: FigurePattern): BanReason {
  return p[0] === "-"
    ? { place, figureId: 4, figureName: "Jamaat", symbols: "all four Rekhas (- - - -)", moonPhase: "Amavasya" }
    : { place, figureId: 16, figureName: "Tariq", symbols: "all four Bindus (0 0 0 0)", moonPhase: "Purnima" };
}

/** Every banning placement in the chart (Place 15 checked first, then Place 1). Empty when the chart may be read. */
export function banReasons(chart: PrashnaChart): BanReason[] {
  const out: BanReason[] = [];
  if (four(chart[15])) out.push(reasonFor(15, chart[15]));
  if (four(chart[1])) out.push(reasonFor(1, chart[1]));
  return out;
}

export function banSentence(r: BanReason): string {
  return `Place ${r.place} holds ${r.figureName} (${r.symbols}), which indicates ${r.moonPhase}.`;
}
