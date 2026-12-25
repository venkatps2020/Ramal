// "Which house for my question?": word matching over the question list, the cheat sheet topics and the "Don't mix up"
// groups. It suggests where similar wordings are filed; it does not interpret the question.

import { MIX_GROUPS, type MixGroup } from "@/lib/data/confusing-pairs";
import { HOUSE_RECALL } from "@/lib/data/cheat-sheet-recall";
import { REAL_QUESTIONS } from "@/lib/study";

const SKIP = new Set(
  ("a about after again all also am an and any are as ask at be been before being but by can client come could did do does " +
    "for from get go going has have how i if in into is it its me my near new no not of on or our out shall she he should so " +
    "that the their them there these they this through to up us was we what when where whether which who whom why will with " +
    "would you your happen matter house more than some soon").split(" ")
);

/** Words that mean the same for this purpose. */
const SAME: Record<string, string> = {
  marry: "marriage", married: "marriage", wedding: "marriage", wed: "marriage",
  employment: "job", service: "job",
  illness: "disease", sickness: "disease", sick: "disease", ill: "disease",
  overseas: "abroad", foreign: "abroad",
  lend: "loan", lent: "loan", borrow: "loan", borrowed: "loan",
  stole: "theft", stolen: "theft", thief: "theft",
  mom: "mother", mum: "mother", dad: "father", papa: "father",
};

const stem = (word: string) => {
  const w = SAME[word] ?? word;
  if (w.length <= 4) return w;
  const cut = w.replace(/ies$/, "y").replace(/(ing|ed)$/, "").replace(/(ss|us|is)$|s$/, "$1");
  return SAME[cut] ?? cut.replace(/e$/, "");
};

export const words = (text: string): string[] =>
  Array.from(new Set((text.toLowerCase().match(/[a-z]+/g) ?? []).filter((w) => w.length > 1 && !SKIP.has(w)).map(stem)));

interface Entry {
  house: number;
  words: Set<string>;
  weight: number;
  /** A question to show as a similar one. */
  sample?: string;
  group?: MixGroup;
}

const entry = (house: number, text: string, weight: number, extra: Partial<Entry> = {}): Entry => ({ house, words: new Set(words(text)), weight, ...extra });

const ENTRIES: Entry[] = [
  ...MIX_GROUPS.flatMap((g) => g.items.map((i) => entry(i.house, `${g.name} ${i.text} ${i.example}`, 1.5, { sample: i.example, group: g }))),
  ...HOUSE_RECALL.slice(0, 12).flatMap((r) => [...r.topics, ...(r.more ?? [])].map((t) => entry(r.house, t, 1.3))),
  ...REAL_QUESTIONS.map((q) => entry(q.house, `${q.text.replace("A client asks about:", "")} ${q.subject.startsWith("my ") ? "" : q.subject}`, 1, { sample: q.text })),
];

const COUNT = new Map<string, number>();
for (const e of ENTRIES) e.words.forEach((w) => COUNT.set(w, (COUNT.get(w) ?? 0) + 1));

/** Rare words count for more; long entries for a little less. */
const score = (query: string[], e: Entry) => {
  const hit = query.filter((w) => e.words.has(w)).reduce((sum, w) => sum + Math.log(ENTRIES.length / COUNT.get(w)!), 0);
  return (hit * e.weight) / (1 + e.words.size / 40);
};

export interface Found {
  house: number;
  samples: string[];
  score: number;
}

export interface FinderResult {
  houses: Found[];
  groups: MixGroup[];
  /** Words of the question that nothing in the app uses. */
  unknown: string[];
}

export function findHouses(question: string): FinderResult {
  const query = words(question);
  const hits = ENTRIES.map((e) => ({ e, s: score(query, e) })).filter((h) => h.s > 0).sort((a, b) => b.s - a.s);
  const byHouse = new Map<number, typeof hits>();
  for (const h of hits) byHouse.set(h.e.house, [...(byHouse.get(h.e.house) ?? []), h]);
  const ranked = Array.from(byHouse, ([house, list]) => ({
    house,
    score: list[0].s + 0.3 * ((list[1]?.s ?? 0) + (list[2]?.s ?? 0)),
    samples: Array.from(new Set(list.flatMap((h) => (h.e.sample ? [h.e.sample] : [])))).slice(0, 3),
  })).sort((a, b) => b.score - a.score);
  const houses = ranked.filter((r) => r.score >= ranked[0].score * 0.55).slice(0, 3);
  const best = hits.find((h) => h.e.group)?.s ?? 0;
  const groups = Array.from(new Set(hits.filter((h) => h.e.group && h.s >= best * 0.8).map((h) => h.e.group!))).slice(0, 2);
  return { houses, groups, unknown: (question.toLowerCase().match(/[a-z]+/g) ?? []).filter((w) => w.length > 2 && !SKIP.has(w) && !COUNT.has(stem(w))) };
}

/** The "Don't mix up" group that separates two houses for this question, if one shares a word with it. */
export function mixGroupFor(question: string, right: number, picked: number): MixGroup | undefined {
  const query = words(question.replace("A client asks about:", ""));
  return ENTRIES.filter((e) => e.group && e.group.items.some((i) => i.house === right) && e.group.items.some((i) => i.house === picked))
    .map((e) => ({ group: e.group!, s: (e.house === right || e.house === picked ? 1 : 0.5) * score(query, e) }))
    .filter((h) => h.s > 0)
    .sort((a, b) => b.s - a.s)[0]?.group;
}
