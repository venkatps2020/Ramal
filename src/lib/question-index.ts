// One search over everything a prediction can start from: the notes' 800 standard questions, 102 scenarios, the 31
// classic Sangraha topics, the 124 relatives and the 16 houses. Forgiving on purpose: words are stemmed, everyday words
// map to the notes' vocabulary (wife -> spouse, abroad -> foreign...), and partial matches are shown after full ones.
import { HOUSE_INTERPRETATIONS } from "@/lib/data/houses";
import { CLASSICAL_RULES } from "@/lib/data/house-rules";
import { CLASS_RULES, CLASS_SEARCH_WORDS } from "@/lib/data/class-notes";
import { bookSetup } from "@/lib/book-questions";
import { displayNo, ALL_QUESTIONS } from "@/lib/data/all-questions";
import { NOTES_RELATIONSHIPS } from "@/lib/data/notes-relationships";
import { NOTES_SCENARIOS } from "@/lib/data/notes-scenarios";
import { NOTES_WITNESS_HOUSES } from "@/lib/data/notes-witness-houses";
import { SANGRAHA_QUESTIONS } from "@/lib/data/sangraha-questions";
import { scenarioSetupToQuestion, setupForTopic, type QuestionSetup } from "@/lib/question-search";

export type EntryKind = "BOOK" | "CLASS" | "QUESTION" | "SCENARIO" | "TOPIC" | "RELATIVE" | "HOUSE";
export const KIND_LABEL: Record<EntryKind, string> = {
  BOOK: "Book question",
  CLASS: "Class question",
  QUESTION: "Question",
  SCENARIO: "Scenario",
  TOPIC: "Classic topic",
  RELATIVE: "Relative",
  HOUSE: "House",
};
export interface IndexEntry {
  id: string;
  kind: EntryKind;
  title: string;
  /** The full question, or the rule / steps. */
  detail: string;
  house: number;
  guided: boolean;
  setup: QuestionSetup;
  titleWords: Set<string>;
  bodyWords: Set<string>;
}

/** Everyday words -> words the notes use. Each group is matched as one query word. */
const SYNONYMS: string[][] = [
  ["job", "career", "work", "employment", "promotion", "boss", "office", "profession", "service", "transfer"],
  ["business", "trade", "shop", "venture", "partnership", "profit", "sale", "sell", "selling"],
  ["money", "wealth", "finance", "financial", "income", "gain", "cash", "fortune", "rich"],
  ["loan", "debt", "borrow", "lend", "lending", "repay", "credit"],
  ["marriage", "marry", "married", "wedding", "spouse", "wife", "husband", "partner", "proposal"],
  ["love", "romance", "romantic", "affair", "lover", "girlfriend", "boyfriend", "relationship"],
  ["divorce", "separation", "separate"],
  ["return", "reconcile", "reconciliation", "reunite", "reunion", "comeback"],
  ["child", "children", "son", "daughter", "baby", "pregnancy", "pregnant", "conception", "progeny", "kid"],
  ["health", "illness", "ill", "sick", "disease", "recovery", "heal", "healing", "cure", "ailment", "pain", "surgery", "hospital", "medical"],
  ["exam", "study", "studies", "education", "school", "college", "degree", "student", "result"],
  ["house", "home", "property", "flat", "land", "plot", "real", "estate", "building", "apartment"],
  ["vehicle", "car", "bike"],
  ["abroad", "foreign", "overseas", "visa", "emigrate", "settle"],
  ["travel", "journey", "trip", "tour", "pilgrimage"],
  ["court", "case", "legal", "lawsuit", "litigation", "lawyer", "police", "jail", "prison", "release"],
  ["enemy", "enemies", "rival", "opponent", "conspiracy", "competition", "election", "win", "victory"],
  ["theft", "thief", "stolen", "steal", "robbery", "lost", "missing", "misplaced"],
  ["father", "dad"],
  ["mother", "mom", "mum"],
  ["brother", "sister", "sibling", "siblings"],
  ["friend", "friends", "neighbour", "neighbor"],
  ["luck", "lucky", "destiny", "fate"],
  ["deity", "god", "worship", "puja", "upasana", "spiritual", "mantra", "sadhana"],
  ["death", "die", "lifespan", "longevity", "alive"],
  ["today", "day", "daily"],
  ["year", "annual", "new"],
  ["gold", "silver", "share", "shares", "stock", "market", "nifty", "sensex", "speculation", "lottery", "gambling", "betting"],
  ["news", "rumour", "rumor", "true", "false", "truth"],
];
const STOP = new Set(["will", "the", "and", "for", "with", "this", "that", "get", "can", "how", "what", "when", "which", "who", "does", "did", "are", "from", "into", "after", "about", "there", "have", "has", "had", "would", "should", "could", "you", "your", "they", "them", "their", "his", "her", "its", "our", "out", "any", "all", "not", "but", "yes"]);

export function stem(w: string): string {
  let s = w.toLowerCase();
  if (s.length <= 3) return s;
  if (s.endsWith("ies") && s.length > 4) return s.slice(0, -3) + "y";
  if (s.endsWith("ied") && s.length > 4) return s.slice(0, -3) + "y";
  if (s.endsWith("ings") && s.length > 6) s = s.slice(0, -4);
  else if (s.endsWith("ing") && s.length > 5) s = s.slice(0, -3);
  else if (s.endsWith("ed") && s.length > 4) s = s.slice(0, -2);
  else if (/(ss|x|z|ch|sh)es$/.test(s)) s = s.slice(0, -2);
  else if (s.endsWith("s") && !s.endsWith("ss") && s.length > 3) s = s.slice(0, -1);
  // drop a final e so "marriage" and "marriages" (and "change"/"changed") share a stem
  if (s.endsWith("e") && s.length > 4) s = s.slice(0, -1);
  return s;
}
function wordsOf(text: string): string[] {
  return text
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 2);
}
function stemSet(text: string): Set<string> {
  return new Set(wordsOf(text).map(stem));
}
const GROUP_OF = new Map<string, Set<string>>();
for (const g of SYNONYMS) {
  const set = new Set(g.map(stem));
  for (const w of g) GROUP_OF.set(stem(w), set);
}
/** Everyday phrases rewritten to one word before matching ("come back" -> "return"). */
const PHRASES: Array<[RegExp, string]> = [
  [/\b(come|coming|came|get|getting|go|going) back\b/g, "return"],
  [/\bget(ting)? married\b/g, "marriage"],
  [/\bgo(ing)? abroad\b/g, "abroad"],
  [/\bfall(ing)? ill\b/g, "illness"],
  [/\bgive birth\b/g, "childbirth"],
  [/\bstock market\b/g, "shares"],
];
/** The query as groups of acceptable stems (one group per meaningful query word). */
export function queryGroups(query: string): Array<{ word: string; stems: Set<string> }> {
  const out: Array<{ word: string; stems: Set<string> }> = [];
  let q = query.toLowerCase();
  for (const [re, to] of PHRASES) q = q.replace(re, to);
  for (const w of wordsOf(q)) {
    if (w.length < 3 || STOP.has(w)) continue;
    const s = stem(w);
    out.push({ word: w, stems: GROUP_OF.get(s) ?? new Set([s]) });
  }
  return out;
}

const themeOf = (h: number): string => {
  if (h >= 13) {
    const w = NOTES_WITNESS_HOUSES.find((x) => x.house === h)!;
    return `Witness house for Houses ${w.supports.join(", ")}`;
  }
  return HOUSE_INTERPRETATIONS.find((x) => x.id === h)?.primaryTheme ?? "";
};
export const HOUSE_THEME: Record<number, string> = Object.fromEntries(Array.from({ length: 16 }, (_, i) => [i + 1, themeOf(i + 1)]));

function entry(id: string, kind: EntryKind, title: string, detail: string, house: number, guided: boolean, setup: QuestionSetup, extra = ""): IndexEntry {
  return { id, kind, title, detail, house, guided, setup, titleWords: stemSet(title), bodyWords: stemSet(`${detail} ${extra}`) };
}

export const INDEX: IndexEntry[] = [
  // The book's own questions (Final book pp. 318-349): answered by the book's rule, not the general Yes/No.
  ...CLASSICAL_RULES.map((r) =>
    entry(`qbook:${r.key}`, "BOOK", r.question, `Cast four figures to see the answer and its details (Final book p. ${r.book.join(", ")}).`, r.house, false, bookSetup(r), CLASS_SEARCH_WORDS[r.key])
  ),
  ...CLASS_RULES.map((r) =>
    entry(`qbook:${r.key}`, "CLASS", r.question, "Taught in class, not in the book.", r.house, false, bookSetup(r), CLASS_SEARCH_WORDS[r.key])
  ),
  ...ALL_QUESTIONS.map((q) =>
    entry(
      `q${q.house}.${q.no}`,
      "QUESTION",
      q.topic,
      q.question,
      q.house,
      q.note !== null,
      { label: q.topic, house: q.house, type: q.type, method: q.method, formulaHouses: null, topicNo: null, questionKey: `${q.house}.${q.no}`, scenarioIndex: null, source: `House ${q.house} question ${displayNo(q)}` },
      q.rule
    )
  ),
  ...NOTES_SCENARIOS.map((s, i) => {
    const setup = scenarioSetupToQuestion(i);
    return entry(`s${i}`, "SCENARIO", s.scenario, `Rule: ${s.rule}. Witness: ${s.witness}.`, setup.house, false, setup);
  }),
  ...SANGRAHA_QUESTIONS.flatMap((t) => {
    const setup = setupForTopic(t.no);
    return setup ? [entry(`t${t.no}`, "TOPIC", t.topic, `Classic question ${t.no} of the 31 (Prastar answers are highlighted).`, setup.house, false, setup)] : [];
  }),
  ...NOTES_RELATIONSHIPS.map((r) =>
    entry(
      `r${r.no}`,
      "RELATIVE",
      r.relation,
      r.steps,
      r.targetHouse,
      false,
      { label: `Relative: ${r.relation}`, house: r.targetHouse, type: "AGAM", method: r.plusH1 ? "ADD_H1" : "DIRECT", formulaHouses: null, topicNo: null, questionKey: null, scenarioIndex: null, source: "Relationship directory" },
      r.targetNote
    )
  ),
  ...Array.from({ length: 16 }, (_, i) => i + 1).map((h) => {
    const hi = HOUSE_INTERPRETATIONS.find((x) => x.id === h);
    const extra = hi ? [hi.directItems, hi.healthBody, hi.familyRelationships, hi.moneyMaterial, hi.workCareer, hi.travelMovement, hi.psychologicalSpiritual, hi.primaryQuestionUse].join(" ") : "";
    return entry(
      `h${h}`,
      "HOUSE",
      `House ${h}: ${HOUSE_THEME[h]}`,
      hi?.primaryQuestionUse ?? HOUSE_THEME[h],
      h,
      false,
      { label: `House ${h}: ${HOUSE_THEME[h]}`, house: h, type: "AGAM", method: h === 5 || h >= 13 ? "DIRECT" : "ADD_H1", formulaHouses: null, topicNo: null, questionKey: null, scenarioIndex: null, source: "House" },
      extra
    );
  }),
];

export interface SearchHit {
  entry: IndexEntry;
  /** Query words found (out of `of`). */
  matched: number;
  of: number;
  score: number;
  /** Query words that found nothing in this entry. */
  missing: string[];
}
const KIND_ORDER: Record<EntryKind, number> = { BOOK: -1, CLASS: -1, QUESTION: 0, SCENARIO: 1, TOPIC: 2, RELATIVE: 3, HOUSE: 4 };

const plain = (t: string) => t.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

/** Ranked hits: entries matching every query word first, then the closest partial matches. */
export function search(query: string, opts: { kinds?: EntryKind[]; house?: number | null; limit?: number } = {}): SearchHit[] {
  const groups = queryGroups(query);
  const pool = INDEX.filter((e) => (!opts.kinds || opts.kinds.includes(e.kind)) && (opts.house == null || e.house === opts.house));
  if (groups.length === 0) return [];
  const hits: SearchHit[] = [];
  for (const e of pool) {
    let matched = 0;
    let score = 0;
    const missing: string[] = [];
    for (const g of groups) {
      const inTitle = [...g.stems].some((s) => e.titleWords.has(s));
      const inBody = !inTitle && [...g.stems].some((s) => e.bodyWords.has(s));
      if (inTitle || inBody) {
        matched++;
        score += inTitle ? 3 : 1;
        // the exact word typed counts a little more than a synonym
        if (e.titleWords.has(stem(g.word)) || e.bodyWords.has(stem(g.word))) score += 0.5;
      } else missing.push(g.word);
    }
    if (matched === 0) continue;
    // the question typed word for word comes first
    if (plain(e.title) === plain(query)) score += 100;
    hits.push({ entry: e, matched, of: groups.length, score, missing });
  }
  const witness = (e: IndexEntry) => (e.house >= 13 ? 1 : 0); // witness-house checks after the topic-house question
  hits.sort((a, b) => b.matched - a.matched || b.score - a.score || witness(a.entry) - witness(b.entry) || KIND_ORDER[a.entry.kind] - KIND_ORDER[b.entry.kind] || a.entry.house - b.entry.house);
  // With several query words, drop weak partial matches when there are enough strong ones.
  const full = hits.filter((h) => h.matched === h.of).length;
  const keep = groups.length > 1 && full >= 5 ? hits.filter((h) => h.matched >= Math.max(1, h.of - 1)) : hits;
  return keep.slice(0, opts.limit ?? 40);
}

/** Life areas for browsing without typing: each is a set of words searched as "any". */
export const LIFE_AREAS: Array<{ id: string; label: string; words: string }> = [
  { id: "career", label: "Job & career", words: "job career promotion transfer boss" },
  { id: "business", label: "Business & profit", words: "business profit trade partnership sale" },
  { id: "money", label: "Money & loans", words: "money wealth loan debt investment" },
  { id: "marriage", label: "Marriage", words: "marriage spouse divorce proposal" },
  { id: "love", label: "Love", words: "love romance affair" },
  { id: "children", label: "Children", words: "children pregnancy baby son daughter" },
  { id: "education", label: "Education & exams", words: "exam education study degree" },
  { id: "health", label: "Health", words: "health illness recovery surgery disease" },
  { id: "property", label: "Home & property", words: "property house flat land vehicle" },
  { id: "travel", label: "Travel & abroad", words: "foreign abroad travel journey pilgrimage" },
  { id: "legal", label: "Court & enemies", words: "court case legal enemy conspiracy jail" },
  { id: "theft", label: "Theft & lost things", words: "theft thief stolen lost missing" },
  { id: "family", label: "Family & relatives", words: "father mother brother sister family relative" },
  { id: "luck", label: "Luck & spiritual", words: "luck deity worship spiritual mantra dream" },
  { id: "markets", label: "Markets & speculation", words: "gold silver shares stock speculation lottery" },
];

/** Everything for one life area: any of its words, questions and scenarios first. */
export function searchArea(areaId: string): SearchHit[] {
  const area = LIFE_AREAS.find((a) => a.id === areaId);
  if (!area) return [];
  const out = new Map<string, SearchHit>();
  for (const w of area.words.split(" ")) for (const h of search(w, { kinds: ["BOOK", "CLASS", "QUESTION", "SCENARIO"], limit: 400 })) if (!out.has(h.entry.id)) out.set(h.entry.id, { ...h, matched: 1, of: 1, missing: [] });
  return [...out.values()].sort((a, b) => b.score - a.score || a.entry.house - b.entry.house || KIND_ORDER[a.entry.kind] - KIND_ORDER[b.entry.kind]);
}
