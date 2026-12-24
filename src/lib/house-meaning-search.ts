// Search for the "House meanings" screen: the Houses Summary topics and questions rank first, then the wider house text.

import { HOUSE_RECALL } from "@/lib/data/cheat-sheet-recall";
import { HOUSE_INTERPRETATIONS } from "@/lib/data/houses";
import { SUMMARY_QUESTIONS } from "@/lib/data/summary-questions";
import { searchHouses } from "@/lib/house-search";

export function searchHouseMeanings(query: string) {
  const q = query.trim().toLowerCase();
  if (!q) return HOUSE_INTERPRETATIONS.map((house) => ({ house, score: 0, snippet: null as string | null }));
  const wider = searchHouses(q);
  const has = (s: string) => s.toLowerCase().includes(q);

  return HOUSE_INTERPRETATIONS.flatMap((house) => {
    const recall = HOUSE_RECALL[house.id - 1];
    const topic = recall.topics.find(has);
    const item = recall.more?.find(has);
    const question = SUMMARY_QUESTIONS.find((x) => x.house === house.id && has(x.text))?.text;
    const other = wider.find((r) => r.house.id === house.id);
    const found = topic ?? item ?? question;
    const score = topic ? 40 : item ? 30 : question ? 20 : (other?.score ?? 0);
    return score ? [{ house, score, snippet: found ?? other?.snippet ?? null }] : [];
  }).sort((a, b) => b.score - a.score || a.house.id - b.house.id);
}
