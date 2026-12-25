// Study modes built on the cheat sheet: the daily-five streak, the reverse quiz and practice on real questions.

import { NOTES_SCENARIOS } from "@/lib/data/notes-scenarios";
import { ALL_QUESTIONS } from "@/lib/data/all-questions";
import { HOUSE_RECALL } from "@/lib/data/cheat-sheet-recall";
import { LIFE_AREAS } from "@/lib/data/life-areas";
import { SUMMARY_QUESTIONS } from "@/lib/data/summary-questions";
import { shuffle } from "@/lib/house-quiz";

export const DAILY_KEY = "ramal.dailyFive.v1";
export const REVERSE_MISSED_KEY = "ramal.missedReverse.v1";
export const REAL_MISSED_KEY = "ramal.missedReal.v1";
/** Practice questions already answered, so that later rounds bring new ones. */
export const REAL_SEEN_KEY = "ramal.seenReal.v1";

export interface Streak {
  last?: string;
  streak?: number;
}

/** The local calendar date as yyyy-mm-dd. */
export function dayKey(d: Date): string {
  const two = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${two(d.getMonth() + 1)}-${two(d.getDate())}`;
}

const dayBefore = (d: Date) => dayKey(new Date(d.getFullYear(), d.getMonth(), d.getDate() - 1));

export function finishDay(s: Streak, today: Date): Required<Streak> {
  const key = dayKey(today);
  if (s.last === key) return { last: key, streak: s.streak ?? 1 };
  return { last: key, streak: s.last === dayBefore(today) ? (s.streak ?? 0) + 1 : 1 };
}

/** The streak to show: it lapses once a whole day has been skipped. */
export function currentStreak(s: Streak, today: Date): { streak: number; doneToday: boolean } {
  const doneToday = s.last === dayKey(today);
  return { streak: doneToday || s.last === dayBefore(today) ? (s.streak ?? 0) : 0, doneToday };
}

// Topics of one family are too close to use as "wrong" choices for each other (dreams sit in 3 and 9, and so on).
const FAMILIES = [
  /debt|loan|lending/i, /inherit/i, /dream/i, /exam|education|study|writing/i, /journey|travel|far/i,
  /marriage|affair|love|romance|meeting/i, /money|wealth|gain|profit|income|savings/i, /death|crisis|lifespan/i,
  /disease|hospital|health|injury/i, /child|daughter|son-in-law/i, /enem|quarrel|spying|secret|black magic|fraud|spirit/i,
  /court|government|case|inquiry|jail/i, /election/i, /theft|thief|lost|missing|runaway|treasure/i,
  /prestige|honour|reputation|fame/i, /luck|success|fortune|wish/i, /sibling|brother|uncle|relative|family/i,
  /news|rumour|letter|message/i,
];

const tooClose = (a: string, b: string) => FAMILIES.some((f) => f.test(a) && f.test(b));

export interface ReverseRound {
  house: number;
  options: { text: string; right: boolean }[];
}

/** One house and eight topics: three or four belong to it, the rest do not. Missed houses come first. */
export function makeReverseRound(random: () => number = Math.random, missed: number[] = [], avoid?: number): ReverseRound {
  const areas = HOUSE_RECALL.filter((r) => r.house <= 12);
  const pool = areas.filter((r) => r.house !== avoid && (missed.length === 0 || missed.includes(r.house)));
  const target = shuffle(pool.length ? pool : areas.filter((r) => r.house !== avoid), random)[0];
  const right = shuffle(target.topics, random).slice(0, random() < 0.5 ? 3 : 4);
  const others = areas
    .filter((r) => r.house !== target.house)
    .flatMap((r) => r.topics)
    .filter((t) => !target.topics.some((own) => tooClose(own, t)));
  const wrong = shuffle(others, random).slice(0, 8 - right.length);
  return {
    house: target.house,
    options: shuffle([...right.map((text) => ({ text, right: true })), ...wrong.map((text) => ({ text, right: false }))], random),
  };
}

export interface RealQuestion {
  key: string;
  text: string;
  house: number;
  /** What the question is about, shown with the answer. */
  subject: string;
  /** Other houses that are also a right answer. */
  also?: number[];
  /** A study question written from the house's life areas, not from the book. */
  added?: boolean;
  /** The comment shown after answering, about this question. */
  why?: string;
}

export const isRightHouse = (q: RealQuestion, pick: number) => q.house === pick || !!q.also?.includes(pick);

/** Lines that name the house, or are headings rather than questions, are left out of practice. */
const GIVEAWAY = /house|\bH\d|\bcard\b|\d(st|nd|rd|th)\b|^(matters|questions related)/i;
const plain = (s: string) => s.replace(/\s*[\[(][^\])]*[\])]/g, "").trim();

/** Questions from the app's question bank and the Houses Summary for Houses 1-12 whose wording does not give the house away. */
const BANK: RealQuestion[] = ALL_QUESTIONS.filter((q) => q.house <= 12)
  .map((q) => ({
    key: `${q.house}.${q.no}`,
    house: q.house,
    // Titles sometimes carry a calculation note in brackets, such as "(10th + 2nd = 11th)".
    subject: q.topic.replace(/\s*\([^)]*(\bH\d|\d(st|nd|rd|th)\b)[^)]*\)/g, "").trim(),
    text: plain(q.question),
  }))
  .filter((q) => !GIVEAWAY.test(q.text));

/** Scenarios that the other question banks also place under a second house. */
const SCENARIO_ALSO: [string, number[]][] = [
  ["deposits and investments", [2]],
  ["Higher education", [9]],
  ["Marrying a foreign national", [7]],
  ["job abroad", [10]],
];

const SOURCED: RealQuestion[] = [
  ...BANK,
  ...SUMMARY_QUESTIONS.map((q, i) => ({
    key: `s.${i}`,
    house: q.house,
    also: q.also,
    subject: HOUSE_RECALL[q.house - 1].hook.toLowerCase(),
    text: plain(q.text),
  })).filter((q) => !GIVEAWAY.test(q.text)),
  // The notes' scenarios are topics rather than questions. Those that lean on a second house are left out.
  ...NOTES_SCENARIOS.map((c, i) => ({
    key: `c.${i}`,
    house: c.house,
    subject: HOUSE_RECALL[c.house - 1]?.hook.toLowerCase() ?? "",
    text: plain(c.scenario),
    full: c.scenario,
  }))
    .filter((q) => q.house <= 12 && !GIVEAWAY.test(q.text) && !/\bH\d|combined|compare/i.test(q.full))
    .map(({ full, ...q }) => ({ ...q, also: SCENARIO_ALSO.find(([words]) => full.includes(words))?.[1], text: `A client asks about: ${q.text}.` })),
];

/** Practice questions written from each house's life areas. They carry their own area's comment. */
const AREA_QUESTIONS: RealQuestion[] = LIFE_AREAS.flatMap((a) =>
  a.questions.map((text) => ({ key: `a.${a.house}.${text}`, house: a.house, subject: HOUSE_RECALL[a.house - 1].hook.toLowerCase(), text, added: true, why: a.why }))
);

/** Why this question is read in its house: the first life area whose words appear in its title, then in its wording. */
function whyFor(q: RealQuestion): string {
  const areas = LIFE_AREAS.filter((a) => a.house === q.house);
  const generic = q.subject === HOUSE_RECALL[q.house - 1].hook.toLowerCase();
  const found = (!generic && areas.find((a) => a.match.test(q.subject))) || areas.find((a) => a.match.test(q.text.replace("A client asks about:", "")));
  if (found) return found.why;
  return generic ? `The source question list places this wording in House ${q.house}.` : `The question list places "${q.subject}" in House ${q.house}.`;
}

// Hiring and trusting staff: the sources place it in both Houses 3 and 6 (the book's servant question adds Houses 1 and
// 6, its House 3 list also names staff), so either is accepted. Runaways and theft stay with their own house.
const STAFF = /servant|maid|live-in helper|domestic worker|new driver, cook/i;
const NOT_HIRING = /abscond|runaway|ran away|left without|steal|stole|theft/i;
const STAFF_WHY = "Both answers count here: staff are listed under House 3 and under House 6, and the book reads the good servant question from House 6 with House 1.";

function eitherStaffHouse(q: RealQuestion): RealQuestion {
  if ((q.house !== 3 && q.house !== 6) || !STAFF.test(q.text) || NOT_HIRING.test(q.text)) return q;
  return { ...q, also: [q.house === 3 ? 6 : 3], why: STAFF_WHY };
}

export const REAL_QUESTIONS: RealQuestion[] = [...SOURCED.map((q) => ({ ...q, why: whyFor(q) })), ...AREA_QUESTIONS].map(eitherStaffHouse);

/** Questions answered this recently are not brought back, even if they were missed. */
const RECENT = 30;

/**
 * A question not yet asked this round, from the chosen houses if any are given. Questions answered in earlier rounds
 * wait until every other one has had its turn, except that one missed question may come back in each round.
 */
export function makeRealQuestion(random: () => number = Math.random, missed: string[] = [], asked: string[] = [], houses?: number[], seen: string[] = []): RealQuestion {
  const rest = REAL_QUESTIONS.filter((q) => !asked.includes(q.key) && (!houses?.length || houses.includes(q.house)));
  const done = new Set(seen);
  const fresh = rest.filter((q) => !done.has(q.key));
  const recent = new Set(seen.slice(-RECENT));
  const again = asked.some((k) => missed.includes(k)) ? [] : rest.filter((q) => missed.includes(q.key) && !recent.has(q.key));
  const pool = again.length && random() < 0.2 ? again : fresh.length ? fresh : rest;
  return pool[Math.floor(random() * pool.length)];
}
