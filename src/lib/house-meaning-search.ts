// Search for the "House meanings" screen: the Houses Summary topics and questions rank first, then the wider house text.

import { HOUSE_RECALL } from "@/lib/data/cheat-sheet-recall";
import { HOUSE_INTERPRETATIONS } from "@/lib/data/houses";
import { HOUSE_SUMMARY } from "@/lib/data/houses-summary";
import { SUMMARY_QUESTIONS } from "@/lib/data/summary-questions";
import { searchHouses } from "@/lib/house-search";
import type { HouseInterpretation } from "@/lib/types";

const MEANING_FIELDS = [
  "primaryTheme",
  "directItems",
  "primaryQuestionUse",
  "healthBody",
  "familyRelationships",
  "moneyMaterial",
  "workCareer",
  "travelMovement",
  "psychologicalSpiritual",
  "expandedItems",
  "specialDerived",
] as const;

export interface MatchGroup {
  label: string;
  lines: string[];
}

/** Every line of one house that contains the word, grouped by where it comes from. A line is listed only once. */
function matchingLines(house: HouseInterpretation, q: string): MatchGroup[] {
  const summary = HOUSE_SUMMARY[house.id];
  const recall = HOUSE_RECALL[house.id - 1];
  const seen = new Set<string>();
  const group = (label: string, lines: string[]): MatchGroup => ({
    label,
    lines: lines.filter((line) => {
      const key = line.trim().toLowerCase().replace(/[.?]$/, "");
      if (!key.includes(q) || seen.has(key)) return false;
      seen.add(key);
      return true;
    }),
  });
  return [
    group("What the house covers", summary.significations),
    group("Students ask", summary.student),
    group("Classical prashna", summary.classical),
    group("Quick look-up", summary.quick),
    group("Topics", [...recall.topics, ...(recall.more ?? [])]),
    group("Other meanings", MEANING_FIELDS.flatMap((f) => house[f].split(";").map((x) => x.trim()))),
  ].filter((g) => g.lines.length);
}

export function searchHouseMeanings(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return HOUSE_INTERPRETATIONS.map((house) => ({ house, score: 0, matches: [] as MatchGroup[] }));
  const wider = searchHouses(q);
  const has = (s: string) => s.toLowerCase().includes(q);

  return HOUSE_INTERPRETATIONS.flatMap((house) => {
    const recall = HOUSE_RECALL[house.id - 1];
    const topic = recall.topics.find(has);
    const item = recall.more?.find(has);
    const question = SUMMARY_QUESTIONS.find((x) => x.house === house.id && has(x.text))?.text;
    const matches = matchingLines(house, q);
    const other = wider.find((r) => r.house.id === house.id);
    const score = topic ? 40 : item ? 30 : question ? 20 : (other?.score ?? (matches.length ? 1 : 0));
    return score ? [{ house, score, matches }] : [];
  }).sort((a, b) => b.score - a.score || a.house.id - b.house.id);
}
