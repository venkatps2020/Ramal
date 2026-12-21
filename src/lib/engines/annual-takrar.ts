// Iterative Takrar Annual Forecast (Ramal Notes Revision, Module 2). Works for any coming year.
//   Cast Attempt 1 (H1-H4, then H5-H16). The four pairs H1=H13, H2=H10, H3=H11, H4=H14 must ALL match (no partial credit).
//   If not, Attempt n+1 is re-seeded from the previous chart: new H1 = old H13, H2 = old H10, H3 = old H11, H4 = old H14,
//   and the 16 houses are rebuilt. Repeat until all four pairs match. Amavasya (#4 Jamaat) / Purnima (#16 Tariq), labels per the Final book p. 98, restrictions are ignored here.
import { patternToFigureId, type FourIds } from "@/lib/engines/casting";
import { patternsEqual } from "@/lib/engines/figure";
import { buildPrashnaKundali } from "@/lib/engines/kundali";
import type { PrashnaChart } from "@/lib/types";

/** The four Takrar pairs: [house, house it must equal]. */
export const TAKRAR_PAIRS: Array<[number, number]> = [
  [1, 13],
  [2, 10],
  [3, 11],
  [4, 14],
];
/** Where the next attempt's H1-H4 come from. */
export const RESEED_FROM: [number, number, number, number] = [13, 10, 11, 14];

export interface TakrarAttempt {
  attempt: number;
  seed: FourIds;
  chart: PrashnaChart;
  pairs: Array<{ a: number; b: number; match: boolean }>;
  allMatch: boolean;
}
export interface TakrarRun {
  attempts: TakrarAttempt[];
  /** Attempt number at which all four pairs matched, or null if it never did (a repeating loop or the safety limit). */
  convergedAt: number | null;
  /** Set when the sequence returned to a seed it had already used without converging. */
  looped: boolean;
}

export function auditChart(chart: PrashnaChart) {
  const pairs = TAKRAR_PAIRS.map(([a, b]) => ({ a, b, match: patternsEqual(chart[a], chart[b]) }));
  return { pairs, allMatch: pairs.every((p) => p.match) };
}

export function reseed(chart: PrashnaChart): FourIds {
  return RESEED_FROM.map((h) => patternToFigureId(chart[h])) as FourIds;
}

export function iterateTakrar(seed: FourIds, maxAttempts = 64): TakrarRun {
  const attempts: TakrarAttempt[] = [];
  const seen = new Set<string>();
  let cur = seed;
  for (let n = 1; n <= maxAttempts; n++) {
    const key = cur.join(",");
    if (seen.has(key)) return { attempts, convergedAt: null, looped: true };
    seen.add(key);
    const { chart } = buildPrashnaKundali(cur);
    const audit = auditChart(chart);
    attempts.push({ attempt: n, seed: cur, chart, ...audit });
    if (audit.allMatch) return { attempts, convergedAt: n, looped: false };
    cur = reseed(chart);
  }
  return { attempts, convergedAt: null, looped: false };
}

export interface TakrarGrade {
  rarity: string;
  title: string;
  text: string;
  tone: "great" | "good" | "avg" | "hard";
}
/** Notes 2.3 grading scale by convergence attempt number. */
export function gradeAttempt(n: number): TakrarGrade {
  switch (n) {
    case 1:
      return { rarity: "Extremely rare (about 1 in 10,000 to 1,00,000)", title: "The single greatest year of your life", tone: "great", text: "Unprecedented Rajayoga, peak fortune and effortless success, unmatched by any past or future year." };
    case 2:
      return { rarity: "Very rare", title: "Exceptional, top-tier year (one of the best years)", tone: "great", text: "Major breakthroughs, strong prosperity and smooth fulfilment of goals." };
    case 3:
      return { rarity: "Favourable", title: "Very good, progressive year (better than usual)", tone: "good", text: "Steady growth, positive milestones and clear forward momentum." };
    case 4:
      return { rarity: "Auspicious", title: "Good, auspicious year (Shubh Phal)", tone: "good", text: "Favourable outcomes, stability and constructive rewards for effort." };
    case 5:
      return { rarity: "Most common", title: "Moderate / average year (Madhyam: sometimes joy, sometimes sorrow)", tone: "avg", text: "A balanced mix of gains and routine challenges; steady sailing." };
    default:
      return { rarity: "Warning / caution", title: "Challenging, obstacle-heavy year (difficult year)", tone: "hard", text: "Indicates delays, friction and tests. No mechanical remedy changes this count; practise ethical karma, financial prudence and spiritual discipline throughout the year." };
  }
}
