// The book's 101 questions (Final book pp. 318-349) as choices in Ask a Question. A picked one is stored as the
// question key "book:house.no", so history and saved readings keep it without a new field.
import { CLASSICAL_RULES, type ClassicalRule } from "@/lib/data/house-rules";
import type { QuestionSetup } from "@/lib/question-search";

const PREFIX = "book:";

export const isBookKey = (key: string | null | undefined): boolean => Boolean(key?.startsWith(PREFIX));

export function bookRule(key: string | null | undefined): ClassicalRule | null {
  return isBookKey(key) ? CLASSICAL_RULES.find((r) => r.key === key!.slice(PREFIX.length)) ?? null : null;
}

export function bookSetup(r: ClassicalRule): QuestionSetup {
  return {
    label: r.question,
    house: r.house,
    type: "AGAM",
    method: "ADD_H1",
    formulaHouses: null,
    topicNo: null,
    questionKey: PREFIX + r.key,
    scenarioIndex: null,
    source: `Book question, House ${r.house}`,
  };
}
