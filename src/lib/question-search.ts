// Keyword search over the notes' 800 standardized questions (Ch 5-9) and 102 scenarios (section 3.4).
// Pure ranking, no fuzzy matching: every query word must appear somewhere in the entry.
import { displayNo, ALL_QUESTIONS } from "@/lib/data/all-questions";
import { NOTES_SCENARIOS } from "@/lib/data/notes-scenarios";
import { SANGRAHA_TOPIC_SETUP } from "@/lib/data/sangraha-topic-map";
import { SANGRAHA_QUESTIONS } from "@/lib/data/sangraha-questions";
import type { QuestionMethod } from "@/lib/types/notes";
import { scenarioSetup } from "@/lib/engines/scenario";

/** Everything the question picker pre-fills on New Prediction. */
export interface QuestionSetup {
  label: string;
  house: number;
  type: "AGAM" | "NIRGAM";
  method: QuestionMethod;
  /** Scenario formula (section 3.4), e.g. [7, 12, 1]; null for the standard rule. */
  formulaHouses: number[] | null;
  /** Sangraha topic (1-31) to highlight in the Prastar answers, when known. */
  topicNo: number | null;
  /** "house.no" of the notes question when one was picked (used to run its guided procedure). */
  questionKey: string | null;
  /** Index into the 102 scenarios of notes section 3.4 when a scenario was picked. */
  scenarioIndex: number | null;
  source: string;
}

export function setupForTopic(topicNo: number): QuestionSetup | null {
  const t = SANGRAHA_TOPIC_SETUP.find((x) => x.topicNo === topicNo);
  const q = SANGRAHA_QUESTIONS.find((x) => x.no === topicNo);
  if (!t || !q || t.house === null) return null;
  return {
    label: q.topic,
    house: t.house,
    type: t.type,
    method: t.method,
    formulaHouses: null,
    topicNo,
    questionKey: null,
    scenarioIndex: null,
    source: "Sangraha question " + topicNo,
  };
}

interface Entry {
  haystackTitle: string;
  haystackBody: string;
  setup: QuestionSetup;
  subtitle: string;
}

/** Setup for scenario `i`: house, formula, method and Aagam/Nirgam framing worked out by the scenario engine. */
export function scenarioSetupToQuestion(i: number): QuestionSetup {
  const s = NOTES_SCENARIOS[i];
  const st = scenarioSetup(i);
  return {
    label: s.scenario,
    house: st.house,
    type: st.type,
    method: st.method,
    formulaHouses: st.formula.length > 1 && !(st.formula.length === 2 && st.formula[1] === 1 && st.formula[0] === st.house) ? st.formula : null,
    topicNo: null,
    questionKey: null,
    scenarioIndex: i,
    source: "Scenario table",
  };
}

const ENTRIES: Entry[] = [
  ...ALL_QUESTIONS.map((q) => ({
    haystackTitle: q.topic.toLowerCase(),
    haystackBody: q.question.toLowerCase(),
    subtitle: q.note ? `${q.question} [Guided: ${q.rule}]` : q.question,
    setup: {
      label: q.topic,
      house: q.house,
      type: q.type,
      method: q.method,
      formulaHouses: null,
      topicNo: null,
      questionKey: `${q.house}.${q.no}`,
      scenarioIndex: null,
      source: `House ${q.house} question ${displayNo(q)}`,
    } satisfies QuestionSetup,
  })),
  ...NOTES_SCENARIOS.map((s, i) => ({
    haystackTitle: s.scenario.toLowerCase(),
    haystackBody: s.rule.toLowerCase(),
    subtitle: `Rule: ${s.rule} -- witness ${s.witness}`,
    setup: scenarioSetupToQuestion(i),
  })),
];

export interface QuestionHit {
  setup: QuestionSetup;
  subtitle: string;
  score: number;
}

function words(q: string): string[] {
  return q
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 3);
}

export function searchQuestions(query: string, limit = 8): QuestionHit[] {
  const ws = words(query);
  if (ws.length === 0) return [];
  const hits: QuestionHit[] = [];
  for (const e of ENTRIES) {
    let score = 0;
    let all = true;
    for (const w of ws) {
      const inTitle = e.haystackTitle.includes(w);
      const inBody = e.haystackBody.includes(w);
      if (!inTitle && !inBody) {
        all = false;
        break;
      }
      score += (inTitle ? 3 : 0) + (inBody ? 1 : 0);
    }
    if (all) hits.push({ setup: e.setup, subtitle: e.subtitle, score });
  }
  hits.sort((a, b) => b.score - a.score || a.setup.house - b.setup.house);
  return hits.slice(0, limit);
}
