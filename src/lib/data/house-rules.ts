// Classical Prashna Samooh rules (notes x.y.6 / x.y.7, "Classical Prashna Samooh Rules & Worked Example"), one entry
// per Q&A, encoded from the notes' answer text (verbatim in house-pages.ts CLASSICAL_RULE_TEXT). The notes are the
// authority. Every rule was also read on the Final Ramal book page given in `book` (pp. 318-349, the notes' source);
// `check` records what that reading found. Figure ids: 1 Lahyan, 2 Kabjatul Dakhil, 3 Kabjatul Kharij, 4 Jamaat,
// 5 Farha, 6 Ukla, 7 Ankish, 8 Humra, 9 Bayaj, 10 Nusratul Kharij, 11 Nusratul Dakhil, 12 Utpatul Kharij, 13 Naki,
// 14 Utpatul Dakhil, 15 Ijjatama, 16 Tareekh. Tests: engines/__tests__/house-rules.test.ts checks that every figure the
// notes name in a list rule is in the encoded lists, and the reverse.
import { DAILY, DEITY, LUCKY_COLOUR, yearReading } from "@/lib/data/book-lookups";
import type { FigureNature } from "@/lib/types";

export type Grade = "SHUBH" | "STRONG" | "MOD_SHUBH" | "ASHUBH" | "MODERATE";
/** A list of figure ids, a nature/grade class, or a union of selectors. */
export type Sel = number[] | { nature?: FigureNature[]; grade?: Grade[] } | { any: Sel[] };
export type Formula = Array<number | Formula>;
export interface Outcome {
  when: Sel;
  text: string;
  tone: "good" | "mid" | "bad" | "info";
}
export interface RulePart {
  /** Shown before the working, e.g. "Will it last". */
  label?: string;
  /** Defaults to the rule's formula. */
  formula?: Formula;
  /** 2 = read on a second chart cast for this part (the notes say "cast a new Question Chart"). */
  cast?: 2;
  /** First matching outcome wins. */
  outcomes?: Outcome[];
  /** Lookup by figure id instead of outcomes. */
  table?: Record<number, string>;
  /** Table rows that refer to other rows ("same as for Lahyan, Farha and Bayaj"). */
  refs?: Record<number, number[]>;
  /** Text when no outcome matches; "" = say nothing; undefined = "not among the figures listed". */
  otherwise?: string;
  otherwiseTone?: Outcome["tone"];
}
export type CustomRule =
  | "TAKRAR_H1"
  | "LINES_MOD7"
  | "DOTS_MOD4"
  | "LAWYER_CASE"
  | "SECOND_MARRIAGE"
  | "THEFT_REPEAT"
  | "WISH"
  | "MISSING_ALIVE"
  | "DREAM"
  | "CHILD_GENDER"
  | "CHILDREN"
  | "THIEF"
  | "TEXT_ONLY";
export interface ClassicalRule {
  /** "house.Q", matching CLASSICAL_RULE_TEXT. */
  key: string;
  house: number;
  no: number;
  question: string;
  formula?: Formula;
  parts?: RulePart[];
  custom?: CustomRule;
  /** Fixed guidance shown with the reading (remedies, cautions). */
  advice?: string;
  /** Final Ramal book page(s). */
  book: number[];
  /** Result of reading the rule on the book page. */
  check: string;
}

const D: FigureNature = "DAKHIL";
const S: FigureNature = "SABIT";
const K: FigureNature = "KHARIJ";
const M: FigureNature = "MUNQALIB";
const SAME = "Same rule and figures as the notes.";
/** Notes 1.1.2, boundary 3 (unborn child's sex). Owner ruling 2026-12-18: give the reading; keep a short note. */
export const SEX_CAUTION = "Note: notes 1.1.2 (boundary 3) advise against disclosing an unborn child's sex; the reading is given by the owner's choice.";
const ok = (when: Sel, text: string): Outcome => ({ when, text, tone: "good" });
const mid = (when: Sel, text: string): Outcome => ({ when, text, tone: "mid" });
const bad = (when: Sel, text: string): Outcome => ({ when, text, tone: "bad" });
const info = (when: Sel, text: string): Outcome => ({ when, text, tone: "info" });

const YEARS: Record<number, string> = {};
for (const id of [1, 5, 9, 13]) YEARS[id] = "Troublesome years: 8, 12, 16, 24, 32, 42, 46, 50, 58 and 64.";
for (const id of [2, 6, 10, 14]) YEARS[id] = "Troublesome years: 12, 16, 24, 28, 32, 42, 46, 54 and 62.";
for (const id of [7, 15]) YEARS[id] = "Troublesome years: 6, 14, 18, 20, 22, 27, 34, 39, 47, 51, 53, 55, 60 and 67; also 6, 14, 42, 46, 54 and 62.";
for (const id of [4, 8, 12, 16]) YEARS[id] = "Troublesome years: 12, 20, 23, 27, 36, 45, 53, 61, 63 and 67.";
YEARS[3] = "Troublesome years: 14, 16, 18, 20, 22, 27, 34, 39, 43, 45, 51, 52, 59 and 61.";
YEARS[11] = "Troublesome years: 6, 14, 18, 20, 22, 27, 34, 39, 41, 46, 53, 58, 60 and 67.";

const tableOf = (src: Record<number, { text: string }>) => Object.fromEntries(Object.entries(src).map(([k, v]) => [Number(k), v.text]));
const YEAR_TABLE = Object.fromEntries(Array.from({ length: 16 }, (_, i) => [i + 1, yearReading(i + 1).text]));

export const CLASSICAL_RULES: ClassicalRule[] = [
  // ======================================================================== House 1 (notes 5.1.6, book pp. 318-320)
  {
    key: "1.1", house: 1, no: 1, question: "Will my life pass happily?", formula: [1, 4], book: [318],
    parts: [{ outcomes: [
      ok([2, 9, 11], "Life will be happy."),
      mid([1, 4, 5, 10, 14, 15], "Life will be moderately happy."),
      bad({ grade: ["ASHUBH"] }, "Life will be painful."),
    ] }],
    check: `Book p. 318 (authority): shubh Dakhil/Sabit happy; madhyam shubh or shubh Kharij moderate. Utpatul Dakhil is only madhyam shubh, so it stays moderate (the Revision calls it happy; the book wins). Jamaat and Ijjatama are not in the book; the Revision's moderate reading fills the gap.`,
  },
  {
    key: "1.2", house: 1, no: 2, question: "Will my health remain good?", formula: [1, 6], book: [318],
    parts: [{ outcomes: [ok([1, 2, 5, 9, 10, 11, 14, 16], "Health will remain very good."), mid([4], "Health will be average.")], otherwise: "Health will not be as good as you wish." }],
    check: SAME,
  },
  { key: "1.3", house: 1, no: 3, question: "How will the final phase (old age) of my life be?", custom: "TAKRAR_H1", book: [318, 319], check: `${SAME} Neither source gives a reading for a repeat in House 7.` },
  { key: "1.4", house: 1, no: 4, question: "Which planet and which day of the week are lucky for me?", custom: "LINES_MOD7", book: [319], check: "Same rule. The book prints the remainder for Venus as 3 (a second 3); the notes give 5, which completes the 0-6 sequence." },
  {
    key: "1.5", house: 1, no: 5, question: "How many years will I live (what is my lifespan)?", formula: [1, 4], book: [319],
    parts: [{ outcomes: [
      ok({ nature: [D], grade: ["SHUBH"] }, "You will live 80+ years."),
      mid({ nature: [D], grade: ["ASHUBH"] }, "You will live 80+ years, though your health will fluctuate."),
      ok({ nature: [S], grade: ["SHUBH", "MODERATE"] }, "Lifespan is 70+ years."),
      mid({ nature: [S], grade: ["ASHUBH"] }, "Lifespan is 70+ years, with fluctuating health."),
      bad({ nature: [K, M] }, "A short lifespan is indicated."),
    ] }],
    check: SAME,
  },
  {
    key: "1.6", house: 1, no: 6, question: "Which years of my life will be difficult or troublesome?", formula: [1], book: [319, 320],
    parts: [{ table: YEARS }],
    check: "Same lists. Both sources give Ankish and Ijjatama two lists; the app shows both.",
  },
  {
    key: "1.7", house: 1, no: 7, question: "Will my desired work be completed?", formula: [1, 11], book: [320],
    parts: [{ outcomes: [ok({ nature: [D, S], grade: ["SHUBH"] }, "The work will be completed easily."), mid({ nature: [D], grade: ["ASHUBH"] }, "The work will be completed only after great difficulty and trouble.")], otherwise: "The work will never be completed." }],
    check: SAME,
  },
  // ======================================================================== House 5 (notes 5.2.7, book pp. 326-331)
  {
    key: "5.1", house: 5, no: 1, question: "Will I have children?", formula: [5], book: [326],
    parts: [{ outcomes: [ok({ nature: [D, S] }, "The happiness of having children is certain."), ok([1], "Lahyan (Jupiter's figure): having children is guaranteed.")] }],
    check: SAME,
  },
  { key: "5.2", house: 5, no: 2, question: "How many total children will I have?", custom: "CHILDREN", book: [327], check: "Same rule and counts (the book prints the Moon's 3 as \"31\"). Neither source gives Rahu or Ketu." },
  {
    key: "5.3", house: 5, no: 3, question: "Will I get along well with my children?", formula: [5], book: [327],
    parts: [{ outcomes: [ok([1, 2, 5, 9, 11, 14], "You will get along very well with your children."), mid([4, 15], "The relationship will be good / okay."), mid([10, 16], "No trouble getting along, though for some reason you will have to live apart.")], otherwise: "Getting along will be nearly impossible." }],
    check: SAME,
  },
  {
    key: "5.4", house: 5, no: 4, question: "Which field of education should I choose?", formula: [5], book: [327, 328],
    parts: [{ table: {
      1: "Teaching (B.Ed., D.Ed. and similar).",
      2: "Management courses (MBA, DBM and similar).",
      3: "Courses such as typing, draftsman and similar.",
      4: "Printing technology, chemical courses, journalism.",
      5: "Arts-related fields: architecture, singing and music, interior decoration, textile diploma, film and TV.",
      6: "Law studies or poultry farming courses.",
      7: "Agriculture-related studies.",
      8: "Engineering, security services, police.",
      9: "Medicine and pharmacy (D.Pharm, B.Pharm, MBBS).",
      10: "Civil services and administrative studies (IAS, sociology, political science).",
      11: "Naval studies, law, commerce.",
      12: "Occult or hidden sciences (astrology, Tantra-Mantra).",
      13: "Building construction and civil works.",
      14: "Tourism, film and TV, painting, fine arts.",
      15: "Writing, editing, publishing, journalism, insurance, transport, computers, astrology and astronomy, mobile technology.",
      16: "Agriculture or marine and ocean-related fields.",
    } }],
    check: SAME,
  },
  {
    key: "5.5", house: 5, no: 5, question: "Will I pass / succeed in the exam?", formula: [5], book: [328],
    parts: [{ outcomes: [ok([1, 2, 5, 9, 10, 11, 14], "Success will come easily."), mid([4, 7, 8, 15], "Success will come through hard work.")] }],
    check: SAME,
  },
  {
    key: "5.6", house: 5, no: 6, question: "Will I get opportunities for higher (post-graduate) education?", formula: [5], book: [328],
    parts: [{ outcomes: [ok([1, 2, 4, 5, 9, 11, 14, 15], "You will definitely get the opportunity.")] }],
    check: SAME,
  },
  {
    key: "5.7", house: 5, no: 7, question: "Will I gain fame / success through occult sciences like astrology or Tantra-Mantra?", formula: [5], book: [328],
    parts: [{ outcomes: [ok([1, 2, 5, 16], "Success is certain.")] }, { outcomes: [ok([1, 5, 12], "This figure brings the highest level of success.")], otherwise: "" }],
    check: SAME,
  },
  { key: "5.8", house: 5, no: 8, question: "Will the baby be a boy or a girl?", custom: "CHILD_GENDER", book: [329], check: SAME, advice: SEX_CAUTION },
  {
    key: "5.9", house: 5, no: 9, question: "Is the news I received true or false?", formula: [5], book: [329],
    parts: [{ outcomes: [ok({ nature: [D, S], grade: ["SHUBH"] }, "The news is true.")] }],
    check: SAME,
  },
  {
    key: "5.10", house: 5, no: 10, question: "Will I get a reply to my letter or application? If yes, will it be favourable?", formula: [5], book: [329],
    parts: [
      { label: "Will a reply come", outcomes: [ok([2, 4, 5, 7, 8, 9, 11, 15], "A reply will definitely come.")] },
      { label: "Will it be favourable", outcomes: [ok([2, 4, 5, 9, 11, 14, 15], "The reply will be as expected and profitable."), bad([7, 8], "The reply will not be as profitable as hoped.")], otherwise: "" },
    ],
    check: `${SAME} Both list Utpatul Dakhil among the favourable replies but not among the figures for which a reply comes.`,
  },
  {
    key: "5.11", house: 5, no: 11, question: "Does that person still love me the same way?", formula: [5], book: [329],
    parts: [{ outcomes: [ok([2, 4, 7, 8, 9, 14, 15], "The love is definitely still there.")] }],
    check: SAME,
  },
  {
    key: "5.12", house: 5, no: 12, question: "Will a love marriage be successful?", formula: [5], book: [329],
    parts: [{ outcomes: [ok([2, 4, 5, 7, 9, 11, 14, 15, 16], "The love marriage will succeed.")], otherwise: "It will result in failure." }],
    check: SAME,
  },
  {
    key: "5.13", house: 5, no: 13, question: "Can a secret affair start with the desired person? If yes, will it last?", formula: [1, 12], book: [330],
    parts: [
      { label: "Will it start", outcomes: [mid([1, 5, 6, 7, 12, 16], "The relationship will start.")] },
      { label: "Will it last", cast: 2, formula: [5], outcomes: [mid([2, 4, 5, 7, 8, 9, 11, 15], "The relationship will last."), mid([1, 10, 16], "It will not last long, though there will be no harm or penalty."), bad([3, 6, 12, 13], "Strong risk of defamation, insult, quarrels and physical beatings.")] },
    ],
    check: SAME,
  },
  {
    key: "5.14", house: 5, no: 14, question: "Which deities should I worship (Upasana)?", formula: [5], book: [330, 331],
    parts: [{ table: tableOf(DEITY) }],
    advice: "Every person must first continue the traditional worship of their family.",
    check: "Same table. The notes skip Utpatul Kharij; the book's line in that position names Hanuman (see book-lookups.ts).",
  },
  {
    key: "5.15", house: 5, no: 15, question: "Is sudden wealth (a windfall) written in my destiny?", formula: [5], book: [331],
    parts: [{ outcomes: [ok([2, 5, 8, 11, 14, 15], "Sudden wealth will come.")] }],
    check: SAME,
  },
  {
    key: "5.16", house: 5, no: 16, question: "How will today go for shares, betting, racing, lottery or gambling?", formula: [5], book: [331],
    parts: [{ table: {
      1: "Profit in the beginning, but by evening that profit will not remain.",
      2: "Profit on a large scale.",
      3: "Only loss will occur.",
      4: "Neither profit nor loss.",
      5: "Profit.",
      6: "Loss.",
      7: "Slight loss.",
      8: "Slight profit.",
      9: "Very good profit.",
      10: "Profit at the start, but neither profit nor loss at the end.",
      11: "Very good profit.",
      12: "Heavy loss.",
      13: "Heavy loss.",
      14: "Profit.",
      15: "Average profit.",
      16: "Neither profit nor loss.",
    } }],
    check: SAME,
  },
  // ======================================================================== House 9 (notes 5.3.6, book pp. 339-341)
  {
    key: "9.1", house: 9, no: 1, question: "Is acquiring education / knowledge in my destiny?", formula: [5], book: [339],
    parts: [{ outcomes: [ok({ nature: [D, S], grade: ["SHUBH"] }, "You will acquire education."), mid({ nature: [D, S], grade: ["ASHUBH"] }, "You will have to work very hard for success.")], otherwise: "Education will not happen. (The same rule gives exam results.)" }],
    check: `${SAME} Both read House 5 for this House 9 question.`,
  },
  { key: "9.2", house: 9, no: 2, question: "What is the meaning of the dream I saw?", custom: "DREAM", book: [339], check: SAME },
  { key: "9.3", house: 9, no: 3, question: "Is the missing person alive?", custom: "MISSING_ALIVE", book: [339], check: SAME },
  {
    key: "9.4", house: 9, no: 4, question: "Which gemstone should I wear?", formula: [9], book: [339, 340],
    parts: [{ table: {
      1: "Yellow Sapphire (Pukhraj).",
      2: "Ruby (Manik).",
      3: "Cat's Eye (Vaidurya / Lehsunia).",
      4: "Emerald (Panna).",
      5: "Diamond (Heera).",
      6: "Blue Sapphire (Indraneel / Neelam).",
      7: "Blue Sapphire (Indraneel / Neelam).",
      8: "Red Coral (Moonga).",
      9: "Pearl (Moti).",
      10: "Ruby (Manik).",
      11: "Yellow Sapphire (Pukhraj).",
      12: "Hessonite (Gomed), or Yellow Sapphire; Hessonite is traditionally associated with Rahu.",
      13: "",
      14: "Diamond (Heera).",
      15: "Emerald (Panna).",
      16: "Pearl (Moti).",
    }, otherwise: "Neither the notes nor the book gives a gemstone for Naki." }],
    check: "Same table. Both skip Naki. The book lists Utpatul Kharij twice (Pukhraj, then Gomed); the notes give both.",
  },
  {
    key: "9.5", house: 9, no: 5, question: "Will I go on a pilgrimage?", formula: [1, 9], book: [340],
    parts: [{ outcomes: [ok([7, 9, 12], "A pilgrimage will definitely happen."), ok([1, 3, 8, 10, 11], "A pilgrimage will also happen.")], otherwise: "There is some uncertainty.", otherwiseTone: "mid" }],
    check: "The book's last figure is printed only as \"Nusratul\"; the notes read it as Nusratul [Dakhil], which the app follows.",
  },
  {
    key: "9.6", house: 9, no: 6, question: "How is our luck running these days?", formula: [1, 9], book: [340],
    parts: [{ outcomes: [ok([1, 2, 9, 10, 11, 16], "Luck will run very well."), mid([4, 5, 14, 15], "Luck will be okay / average.")], otherwise: "Luck will run poorly." }],
    check: SAME,
  },
  {
    key: "9.7", house: 9, no: 7, question: "On which day of the week should I start an important task?", formula: [1, 9], book: [340],
    parts: [{ table: {
      1: "Thursday.", 11: "Thursday.",
      2: "Sunday.", 10: "Sunday.",
      3: "Sunday (traditionally Saturday for Saturn, Rahu and Ketu figures).", 6: "Sunday (traditionally Saturday for Saturn, Rahu and Ketu figures).", 7: "Sunday (traditionally Saturday for Saturn, Rahu and Ketu figures).", 12: "Sunday (traditionally Saturday for Saturn, Rahu and Ketu figures).",
      5: "Friday.", 14: "Friday.",
      4: "Wednesday.", 15: "Wednesday.",
      16: "Monday.",
      8: "Tuesday.", 13: "Tuesday.",
    } }],
    check: "Same days. The book also gives Sunday for Kabjatul Kharij, Ukla, Ankish and Utpatul Kharij; the Saturday remark is the notes' own.",
  },
  {
    key: "9.8", house: 9, no: 8, question: "How will today go?", formula: [9, 1], book: [341],
    parts: [{ table: tableOf(DAILY), otherwise: "Neither the notes nor the book gives a line for Farha." }],
    check: `${SAME} Both lists skip Farha.`,
  },
  {
    key: "9.9", house: 9, no: 9, question: "How will the New Year go?", formula: [1, 9], book: [341],
    parts: [{ table: YEAR_TABLE }],
    check: SAME,
  },
  // ======================================================================== House 2 (notes 6.1.5, book pp. 320-323)
  {
    key: "2.1", house: 2, no: 1, question: "Will I gain money today?", formula: [1, 2], book: [320],
    parts: [{ outcomes: [ok({ nature: [D], grade: ["SHUBH"] }, "Financial gain is certain."), mid([4, 9, 15], "Money will be gained after a delay."), bad({ nature: [M, K] }, "No money will be gained at all.")] }],
    check: `Book p. 320: shubh Sabit gives money after a delay; Jamaat and Ijjatama are not named there. Added from the Revision (gap-fill, no conflict).`,
  },
  {
    key: "2.2", house: 2, no: 2, question: "Will I make a profit from this specific work?", formula: [2, 14], book: [320],
    parts: [{ outcomes: [ok({ nature: [S, D], grade: ["SHUBH"] }, "Profit will come easily."), mid({ nature: [S, D], grade: ["ASHUBH"] }, "Profit will come only with difficulty."), bad({ nature: [K, M] }, "There will be no profit at all.")] }],
    check: SAME,
  },
  { key: "2.3", house: 2, no: 3, question: "What kind of affectionate relationship will I have with a particular person?", custom: "DOTS_MOD4", book: [321], check: SAME },
  {
    key: "2.4", house: 2, no: 4, question: "Will my lawyer be good?", formula: [1, 2], book: [321],
    parts: [{ outcomes: [ok([2, 7, 1, 4], "The lawyer is smart and patient."), mid([5, 14], "The lawyer is smart but unable to present the case effectively."), bad([3, 6, 12], "The lawyer is useless; nothing will get done through them.")], otherwise: "The lawyer is average / okay.", otherwiseTone: "mid" }],
    check: SAME,
  },
  { key: "2.5", house: 2, no: 5, question: "Should I accept this legal case / practise law (or hire this lawyer)?", custom: "LAWYER_CASE", book: [321], check: SAME },
  {
    key: "2.6", house: 2, no: 6, question: "Will the loan I gave to someone be recovered?", formula: [2, 1], book: [321],
    parts: [{ outcomes: [ok({ nature: [K, M], grade: ["SHUBH"] }, "Recovery will happen easily."), mid({ nature: [K], grade: ["ASHUBH"] }, "Recovery will be average / partial.")], otherwise: "Recovering the loan is impossible." }],
    check: `Book p. 321 (authority): only inauspicious Kharij gives partial recovery; every other figure, including Ukla and Naki, means recovery is impossible. The Revision's Munqalib addition is not followed.`,
  },
  {
    key: "2.7", house: 2, no: 7, question: "Will I make a profit by selling goods?", formula: [1, 2], book: [322],
    parts: [{ outcomes: [ok({ nature: [D], grade: ["SHUBH"] }, "The goods will sell immediately and bring pure profit."), mid([4, 9, 15], "There will be profit, but you will have to work hard for it."), mid({ nature: [K], grade: ["SHUBH"] }, "The profit will be very small."), bad([3, 6, 7, 8, 12, 13], "Loss or unsold stock: hold off on selling.")] }],
    check: `Book p. 322 names only Dakhil, Sabit and Kharij outcomes. Jamaat, Ijjatama and the loss line for inauspicious figures are added from the Revision (gap-fill, no conflict).`,
  },
  {
    key: "2.8", house: 2, no: 8, question: "Can the joint family break apart?", formula: [1, 2], book: [322],
    parts: [{ outcomes: [
      info([1, 5, 10, 16], "Separation can happen easily."),
      mid([6, 12, 13], "Hard effort will be needed to separate, and expenses will increase."),
      ok([2, 9, 11], "There will be no loss, and the chances of benefit are high."),
      info([4], "You will neither separate from the family nor have any gain or loss."),
      bad([7, 8], "Separation will not happen, and you will face sorrow and distress."),
    ] }],
    check: "The book's third list ends with \"Nusratul\" alone; the notes read it as Nusratul Dakhil, which the app follows.",
  },
  {
    key: "2.9", house: 2, no: 9, question: "How and on what will my money be spent?", formula: [1, 12], book: [322, 323],
    parts: [{ table: {
      1: "On buying gold, a child's foreign travel, brothers and relatives, and religious ceremonies.",
      2: "Invested in business, or spent on a wife's illness, partnerships, auspicious events and jewellery.",
      3: "On siblings, a stepmother, relatives and fire rituals (Havan).",
      4: "On the father, real estate, tree planting, or quarrels and disputes.",
      5: "On children, gambling and speculation, entertainment, food and drink, and clothes.",
      6: "On illness, a mistress, paternal uncles, digging a well, or paying off debts.",
      7: "On a spouse, court cases, travel and maintaining one's reputation.",
      8: "On business, giving loans, or paying off a partner's debt.",
      9: "On long journeys, religious work, the education of a spouse's siblings, the father's illness and charity.",
      10: "On business, the mother, father-in-law, distant relatives and social honour.",
      11: "On fulfilling the wishes of friends, a son-in-law or a daughter-in-law.",
      12: "On unnecessary expenses, bribery, being cheated, debts, illness, a maternal uncle or aunt, or parents' travel.",
      13: "The same as for Lahyan, Farha and Bayaj:",
      14: "The same as for Kabjatul Dakhil:",
      15: "Similar to Kabjatul Kharij, Ankish and Nusratul Kharij:",
      16: "According to Jamaat, Humra and Utpatul Kharij:",
    }, refs: { 13: [1, 5, 9], 14: [2], 15: [3, 7, 10], 16: [4, 8, 12] } }],
    check: SAME,
  },
  // ======================================================================== House 6 (notes 6.2.6, book pp. 332-333)
  {
    key: "6.1", house: 6, no: 1, question: "Will the illness go away?", formula: [1, 6], book: [332],
    parts: [{ outcomes: [ok({ nature: [K, M], grade: ["SHUBH"] }, "The illness will be cured easily."), mid({ nature: [K, M], grade: ["ASHUBH"] }, "Relief will come only with great difficulty."), bad({ nature: [D, S] }, "There will be no relief from the illness.")] }],
    check: SAME,
  },
  {
    key: "6.2", house: 6, no: 2, question: "Will I be able to get a loan?", formula: [1, 6], book: [332],
    parts: [{ outcomes: [ok([2, 6, 9, 8, 11, 14], "The loan will definitely be approved.")] }],
    check: SAME,
  },
  {
    key: "6.3", house: 6, no: 3, question: "Will problems arise if I cannot repay a loan?", formula: [1, 6], book: [332],
    parts: [{ outcomes: [bad([7, 8], "You will definitely face troubles.")], otherwise: "You will not face troubles.", otherwiseTone: "good" }],
    check: SAME,
  },
  {
    key: "6.4", house: 6, no: 4, question: "Should I lend money to the person asking me for a loan?", formula: [1, 12], book: [332],
    parts: [{ outcomes: [ok([1, 2, 5, 9, 10, 11, 14, 16], "There is no harm in lending the money.")] }],
    check: SAME,
  },
  {
    key: "6.5", house: 6, no: 5, question: "Will I succeed in a court case?", formula: [1, 6], book: [332],
    parts: [{ outcomes: [ok([4, 2, 9, 6, 10, 11], "Success will come easily."), mid([8, 14, 15], "Success will come after hard work and trouble.")] }],
    check: SAME,
  },
  {
    key: "6.6", house: 6, no: 6, question: "Will I find a good servant / worker?", formula: [1, 6], book: [333],
    parts: [{ outcomes: [ok({ nature: [D, S], grade: ["SHUBH"] }, "You will get a good worker."), mid({ nature: [D, S], grade: ["ASHUBH"] }, "You will get a worker, but not a good one."), bad({ nature: [K, M] }, "You will not get a worker at all.")] }],
    check: SAME,
  },
  {
    key: "6.7", house: 6, no: 7, question: "Will the conspiracy / secret plot be exposed?", formula: [6], book: [333],
    parts: [{ outcomes: [info({ nature: [D, S], grade: ["SHUBH"] }, "The plot will remain secret."), info({ nature: [D, S], grade: ["ASHUBH"] }, "It will remain secret, though great effort will be needed to keep it hidden."), info({ nature: [K] }, "The secret will be exposed immediately."), info({ nature: [M] }, "It will be exposed after a few days.")] }],
    check: SAME,
  },
  {
    key: "6.8", house: 6, no: 8, question: "If I take revenge on someone, what will happen?", formula: [1, 6], book: [333],
    parts: [{ outcomes: [ok([2, 9, 11, 14], "You will succeed very well."), mid([4, 15], "You will succeed, though not completely."), bad([7, 8], "Revenge will bring pain and financial loss.")], otherwise: "Disgrace and loss." }],
    check: SAME,
  },
  // ======================================================================== House 10 (notes 6.3.5, book pp. 342-347)
  {
    key: "10.1", house: 10, no: 1, question: "Will I get a job? If yes, what kind of job?", formula: [1, 10], book: [342],
    parts: [
      { label: "Will I get a job", outcomes: [ok([2, 10, 6, 9, 11], "You will definitely get a job."), mid([4, 7, 8, 15], "You will get a job with effort.")] },
      { label: "Kind of job", cast: 2, table: {
        1: "A job in a religious institution.",
        2: "A job in a bank or a place dealing with money (accounting, a trust).",
        3: "A job in the transport or postal department.",
        5: "A job managing artists or entertainment.",
        6: "A job in a prison or correctional institution.",
        7: "A job in an organisation that acts as a mediator or broker.",
        8: "A job in the police, military or security services.",
        9: "A job in the Navy.",
        10: "A job as a representative or agent.",
        11: "A job in an educational institution.",
        14: "A job as a government officer.",
        15: "A job in the medicine business, or as a writer or clerk.",
        16: "A job in a royal palace or government house (Raj Bhavan).",
      }, otherwise: "Neither the notes nor the book gives a kind of job for this figure (Jamaat, Utpatul Kharij and Naki are not listed)." },
    ],
    check: `${SAME} Both skip Jamaat, Utpatul Kharij and Naki in the list of job types.`,
  },
  {
    key: "10.2", house: 10, no: 2, question: "Will my reputation and respect remain intact?", formula: [1, 10], book: [342],
    parts: [{ outcomes: [ok([1, 2, 4, 9, 11, 14, 15, 16], "Your reputation will remain intact.")] }],
    check: SAME,
  },
  {
    key: "10.3", house: 10, no: 3, question: "Will I get approval / consent from the government?", formula: [1, 3], book: [342],
    parts: [
      { outcomes: [ok([2, 9, 11, 14, 10], "Approval will be granted very easily."), mid([7, 8], "Approval will come, but only after huge effort and spending a lot of money.")], otherwise: "The work will not succeed, and money will be wasted." },
      { label: "Read as H1 + H10 (the notes' bracketed alternative)", formula: [1, 10], outcomes: [ok([2, 9, 11, 14, 10], "Approval will be granted very easily."), mid([7, 8], "Approval will come, but only after huge effort and spending a lot of money.")], otherwise: "The work will not succeed, and money will be wasted." },
    ],
    check: "The book reads H1 + H3. The notes write \"1st and 3rd [or 10th]\"; the app shows H1 + H3 first and H1 + H10 as the alternative.",
  },
  {
    key: "10.4", house: 10, no: 4, question: "Will I succeed in my ongoing work?", formula: [1, 10], book: [343],
    parts: [{ outcomes: [
      ok([2, 9, 11, 10, 14], "You will succeed very well."),
      mid([4, 15], "You will get average success."),
      mid([7, 8], "Success will come with great difficulty."),
      bad([3, 6, 12, 13], "Effort and money will be wasted and you will not succeed."),
      mid([1, 5, 10, 16], "You will not succeed, but your effort and money will not go to waste."),
    ] }],
    check: `${SAME} Both put Nusratul Kharij in the first list and the last; the app reads the first.`,
  },
  {
    key: "10.5", house: 10, no: 5, question: "Should I start an independent business?", formula: [1, 10], book: [343],
    parts: [
      { label: "Own business", outcomes: [ok([1, 2, 4, 5, 9, 11, 10, 12, 15, 16], "Definitely start your own business.")], otherwise: "Do not start a business; take a job or work in a partnership.", otherwiseTone: "mid" },
      { label: "Partnership (when own business is not indicated)", cast: 2, outcomes: [bad([1, 2, 3, 6, 8, 12, 13, 16], "Avoid the hassle of a partnership and stick to a job.")], otherwise: "A partnership is fine.", otherwiseTone: "good" },
    ],
    check: SAME,
  },
  {
    key: "10.6", house: 10, no: 6, question: "Which business should I choose?", formula: [1, 10], book: [343, 344, 345, 346],
    parts: [{ table: {
      1: "Education-related business: school and college supplies (books, laboratory equipment).",
      2: "Jewellery and bullion, the stock market and speculation, a manpower supply agency, or politics.",
      3: "Synthetic clothing, cold drinks, an ice-cream parlour.",
      4: "Brokerage and agency, green items, printing paper, newspapers and magazines, commission agent, real-estate broker.",
      5: "Drama and cinema, musical instruments, clothing, food items, jewellery, embroidery.",
      6: "Poultry farming.",
      7: "Agricultural supplies (pesticides, seeds, buying and selling farmland).",
      8: "Hospital goods, security-force equipment, iron and steel, factory machinery, medicines.",
      9: "Lodging and boarding, breweries and distilleries, restaurants, resorts, entertainment.",
      10: "Fire-producing items, red goods and products made using fire.",
      11: "Religious items, worship materials, priestly services, or running an educational institution.",
      12: "Electrical appliances and electronics; items of tin, zinc, copper, lead or glass.",
      13: "Red goods of all kinds, tobacco, agricultural products, iron machinery, blood-building medicines.",
      14: "White items (salt, rice, flowers), silk and expensive garments, jewellery and all luxury goods.",
      15: "Brokerage (commission agent) and dark green items.",
      16: "Wooden items (furniture), the banana trade, wholesale silver and silver articles.",
    } }],
    check: SAME,
  },
  {
    key: "10.7", house: 10, no: 7, question: "I am facing failure in business and job. What should I do to succeed?", custom: "TEXT_ONLY", book: [345],
    advice: "Recite the debt-relieving and wealth-increasing Mangal Stotra (composed by Sage Bhargava) daily.",
    check: SAME,
  },
  {
    key: "10.8", house: 10, no: 8, question: "Will I get a transfer? Nearby or far away?", formula: [1, 10], book: [345],
    parts: [{ outcomes: [info([1, 3, 13, 16], "A transfer is certain, to a nearby place."), info([5, 6, 10, 12], "A transfer is certain, to a faraway place.")] }],
    check: SAME,
  },
  {
    key: "10.9", house: 10, no: 9, question: "I wish to enter politics; will I succeed?", formula: [1, 10], book: [345, 346],
    parts: [{ outcomes: [
      ok([2, 9, 10, 14], "You will achieve great success."),
      mid([4, 15], "Success will be average."),
      mid([7, 8], "You will have to work very hard for success."),
      mid([1, 5, 10, 16], "You will definitely succeed, but it will be temporary."),
      bad([3, 6, 12, 13], "Failure is certain, with defamation, financial loss and other troubles."),
    ] }],
    check: `${SAME} Both put Nusratul Kharij in the first list and the fourth; the app reads the first.`,
  },
  {
    key: "10.10", house: 10, no: 10, question: "Should I act upon the advice given by a particular person?", formula: [1, 10], book: [346, 347],
    parts: [{ outcomes: [ok([2, 9, 11, 14], "Act on the advice: it will be beneficial just as expected."), mid([4, 5, 10, 16], "Act on the advice: average benefit."), mid([15], "Average benefit (Ijjatama is listed only among the average figures).")] }],
    check: SAME,
  },
  {
    key: "10.11", house: 10, no: 11, question: "How will my old age pass?", formula: [1, 12], book: [347],
    parts: [{ outcomes: [ok([1, 2, 4, 5, 9, 10, 11, 14, 15, 16], "Old age will pass joyfully and comfortably.")], otherwise: "It will not go as desired." }],
    check: SAME,
  },
  // ======================================================================== House 3 (notes 7.1.7, book pp. 323-324)
  {
    key: "3.1", house: 3, no: 1, question: "Will I receive love and happiness from my brothers and sisters?", formula: [1, 3], book: [323],
    parts: [{ outcomes: [ok({ nature: [D, S], grade: ["SHUBH"] }, "You will definitely get love from your siblings, and they will stand by you."), ok([3], "Kabjatul Kharij, the 3rd house's own figure, is strong by position: sibling affection will definitely be there.")] }],
    check: SAME,
  },
  {
    key: "3.2", house: 3, no: 2, question: "Will living near my brother work out well?", formula: [3, 5], book: [323],
    parts: [{ outcomes: [ok({ grade: ["SHUBH"] }, "You will have good companionship.")], otherwise: "There will be no benefit." }],
    check: SAME,
  },
  {
    key: "3.3", house: 3, no: 3, question: "Will travelling to a nearby city for business be profitable?", formula: [3, 12], book: [324],
    parts: [{ outcomes: [ok({ nature: [D, S], grade: ["SHUBH"] }, "There will definitely be profit."), mid({ nature: [D], grade: ["ASHUBH"] }, "Profit will come only after great difficulties.")], otherwise: "No benefit." }],
    check: SAME,
  },
  {
    key: "3.4", house: 3, no: 4, question: "Is becoming a writer in my destiny?", formula: [1, 3], book: [324],
    parts: [{ outcomes: [ok([2, 4, 11, 14, 15], "Becoming a writer is in your destiny, with a lasting, sustained career."), mid([1, 5, 10, 16], "You will write and publish, though you may not sustain writing to the very end.")], otherwise: "" }],
    check: `Book p. 323 lists all nine as writers, then says Lahyan, Farha, Nusratul Kharij and Tareekh do not sustain it. The Revision only separates the two groups (no conflict).`,
  },
  // ======================================================================== House 7 (notes 7.2.6, book pp. 333-337)
  {
    key: "7.1", house: 7, no: 1, question: "Will I get married?", formula: [1, 7], book: [333],
    parts: [{ outcomes: [ok({ nature: [S, D] }, "Marriage will definitely happen."), ok({ nature: [K], grade: ["SHUBH"] }, "Marriage will take place."), bad({ nature: [K, M], grade: ["ASHUBH"] }, "Marriage will never happen.")] }],
    check: `${SAME} Neither covers auspicious changeable figures (Farha, Tareekh).`,
  },
  {
    key: "7.2", house: 7, no: 2, question: "Will my second marriage be successful?", custom: "SECOND_MARRIAGE", book: [334],
    check: "Same rule. For a man both sources test \"(1) + (2)\" alongside H1 + H7 and H1 + H12; it may be a misprint for (1) + (12), but the app follows the text as printed.",
  },
  {
    key: "7.3", house: 7, no: 3, question: "Will I be able to marry the person I desire?", formula: [1, 7], book: [334],
    parts: [{ outcomes: [
      ok([2, 7, 9, 11], "The marriage will definitely happen."),
      mid([4, 5, 14, 15], "You will have to try hard; no 100% guarantee."),
      bad([8, 13], "Failure is certain, with a high chance of betrayal, insult and financial loss; this figure may even lead to physical fights."),
      bad([3, 6, 12], "Failure is certain, with a high chance of betrayal, insult and financial loss."),
      mid([1, 10, 16], "Even if the marriage does not happen, your mental peace and balance will remain intact."),
    ] }],
    check: "The book's first list ends with \"Nusratul\" alone; the notes read it as Nusratul [Dakhil], which the app follows.",
  },
  {
    key: "7.4", house: 7, no: 4, question: "Will marriage to a foreigner succeed?", formula: [1, 7], book: [335],
    parts: [{ outcomes: [ok([2, 4, 7, 9, 11, 14, 15], "The marriage will be beneficial.")], otherwise: "There is a higher chance of loss." }],
    check: SAME,
  },
  {
    key: "7.5", house: 7, no: 5, question: "Will the wall of suspicion between husband and wife break down?", formula: [1, 7], book: [335],
    parts: [{ outcomes: [ok([1, 3, 5, 10, 12, 13, 16], "The suspicion will definitely clear up.")] }, { outcomes: [mid([3, 6, 12, 13], "A great deal of effort will be required.")], otherwise: "" }],
    check: `${SAME} Both list Ukla in the effort list but not in the main list.`,
  },
  {
    key: "7.6", house: 7, no: 6, question: "Will a divorce happen?", formula: [1, 7], book: [335],
    parts: [{ outcomes: [info([1, 5, 10, 16], "Divorce is likely to happen easily."), info([3, 6, 12, 13], "Divorce will happen only after great difficulty and delay.")], otherwise: "Divorce is impossible.", otherwiseTone: "info" }],
    check: "The book omits the second house (\"1 and [ ] house\"); the notes read it as the 7th, which the app follows.",
  },
  { key: "7.7", house: 7, no: 7, question: "Has a theft actually taken place?", custom: "THEFT_REPEAT", book: [335], check: SAME },
  {
    key: "7.8", house: 7, no: 8, question: "Is the thief a man or a woman?", formula: [1, 7], book: [335, 336],
    parts: [{ outcomes: [info([1, 3, 8, 10, 12], "The thief is a man."), info([2, 5, 6, 7, 9, 11, 14, 16], "The thief is a woman."), info([4, 15], "The thief is a transgender / intersex person.")], otherwise: "Neither the notes nor the book lists Naki for this rule." }],
    check: `${SAME} Both skip Naki.`,
  },
  {
    key: "7.9", house: 7, no: 9, question: "Is my suspicion of theft against a particular person true?", formula: [1, 7], book: [336],
    parts: [{ outcomes: [info([2, 4, 7, 8, 9, 14, 15], "Your suspicion will prove true.")], otherwise: "Your suspicion is not true.", otherwiseTone: "info" }],
    check: SAME,
  },
  {
    key: "7.10", house: 7, no: 10, question: "Will the theft be solved / stolen goods recovered?", formula: [[1, 14], [2, 11]], book: [336],
    parts: [{ outcomes: [ok({ nature: [D, S], grade: ["SHUBH"] }, "All the stolen money and goods will be recovered."), mid({ nature: [S, D], grade: ["ASHUBH"] }, "The full amount will not be recovered.")], otherwise: "Nothing will be recovered." }],
    check: SAME,
  },
  { key: "7.11", house: 7, no: 11, question: "Is the thief an insider or an outsider?", custom: "THIEF", book: [336], check: `${SAME} Neither covers Houses 9 and 10.` },
  {
    key: "7.12", house: 7, no: 12, question: "Is a particular person trustworthy?", formula: [1, 7], book: [337],
    parts: [{ outcomes: [ok([2, 4, 7, 8, 9, 11, 14, 15], "That person can be trusted.")] }],
    check: SAME,
  },
  {
    key: "7.13", house: 7, no: 13, question: "Should I meet a particular person?", formula: [1, 7], book: [337],
    parts: [{ outcomes: [ok([1, 2, 4, 9, 10, 11, 14, 15, 16], "Definitely go and meet them; your work will get done.")], otherwise: "Meeting them is nearly impossible, and even if you meet, the work will not succeed." }],
    check: SAME,
  },
  {
    key: "7.14", house: 7, no: 14, question: "If I start a new venture, will it succeed?", formula: [1, 10], book: [337],
    parts: [{ outcomes: [ok([1, 2, 4, 5, 6, 9, 10, 11, 14, 15, 16], "The venture will succeed.")] }],
    check: SAME,
  },
  {
    key: "7.15", house: 7, no: 15, question: "Will I win a competition or election?", formula: [1, 7], book: [337],
    parts: [{ outcomes: [ok([2, 9, 11, 14], "Victory is certain."), mid([4, 8, 15], "You will have to work very hard.")] }],
    advice: "The notes and the book add that the Abjad point-counting method is also helpful here.",
    check: SAME,
  },
  {
    key: "7.16", house: 7, no: 16, question: "Will that person hold enmity against me?", formula: [7], book: [337],
    parts: [{ outcomes: [ok({ grade: ["SHUBH"] }, "There will be no enmity."), bad({ grade: ["ASHUBH"] }, "There will be enmity.")] }],
    check: `${SAME} Neither covers the moderate figures (Jamaat, Ijjatama).`,
  },
  // ======================================================================== House 11 (notes 7.3.6, book pp. 347-348)
  { key: "11.1", house: 11, no: 1, question: "Will my wish be fulfilled?", custom: "WISH", book: [347], check: SAME },
  {
    key: "11.2", house: 11, no: 2, question: "Will I get a promotion?", formula: [1, 11], book: [347],
    parts: [{ outcomes: [ok([2, 6, 9, 11, 14, 15], "Consider a promotion certain."), mid([4, 7, 8], "Advancement will happen, but you will have to work hard and spend money for it.")] }],
    check: SAME,
  },
  {
    key: "11.3", house: 11, no: 3, question: "Which colour is lucky for me?", formula: [11], book: [347],
    parts: [{ table: tableOf(LUCKY_COLOUR) }],
    check: "The notes' list stops at Utpatul Dakhil; Ijjatama (green) and Tareekh (white) come from the book, whose 4th entry misprints Jamaat as Bayaz.",
  },
  {
    key: "11.4", house: 11, no: 4, question: "Will someone help me, and will the helper be a friend or a relative?", formula: [1, 11], book: [348],
    parts: [{ outcomes: [ok([2, 4, 7, 9], "Help will definitely arrive, and the helper will be a relative."), ok({ grade: ["SHUBH"] }, "The helper will be a close friend within your family circle.")] }],
    check: "The book says \"other figures\" give a friend as helper; the notes say \"other auspicious figures\", which the app follows.",
  },
  // ======================================================================== House 4 (notes 8.1.7, book pp. 324-326)
  {
    key: "4.1", house: 4, no: 1, question: "Is happiness from my father in my destiny?", formula: [1, 4], book: [324],
    parts: [{ outcomes: [ok({ grade: ["SHUBH"] }, "Happiness from your father is in your destiny."), bad({ grade: ["ASHUBH"] }, "It is not in your destiny.")] }],
    check: `${SAME} Neither covers the moderate figures (Jamaat, Ijjatama).`,
  },
  {
    key: "4.2", house: 4, no: 2, question: "Is owning property in my destiny?", formula: [4, 1], book: [324],
    parts: [{ outcomes: [ok({ nature: [D, S] }, "Property happiness is in your destiny.")] }],
    check: `Book p. 324 (authority): any Dakhil or Sabit figure. The Revision narrows this to shubh figures only; not followed.`,
  },
  {
    key: "4.3", house: 4, no: 3, question: "Will buying this house or flat be profitable?", formula: [4, 8], book: [324, 325],
    parts: [{ outcomes: [ok([2, 11, 14], "There will be moderate profit."), bad({ any: [{ nature: [D], grade: ["ASHUBH"] }, [7], { nature: [K, M] }] }, "Do not buy the house; it will only bring loss.")] }],
    check: `Book pp. 324-325 (authority): average profit for the three Dakhil figures; Ankish, Kharij and Munqalib mean loss. The Revision (certain profit; moderate for other auspicious figures) is not followed.`,
  },
  {
    key: "4.4", house: 4, no: 4, question: "Will there be water in this well?", formula: [1, 4], book: [325],
    parts: [{ outcomes: [ok([9, 16], "Water will definitely be found."), mid([7, 3, 6, 12, 11], "Water will come, but it will not last many days.")], otherwise: "There is little chance of finding water." }],
    check: `Book p. 325 (authority): water that does not last = Ankish, Kabjatul Kharij, Ukla, Utpatul Kharij, Nusratul Dakhil. The Revision lists Nusratul Kharij instead; not followed.`,
  },
  {
    key: "4.5", house: 4, no: 5, question: "A person who left home has not returned. Are they alive?", formula: [1, 4], book: [325],
    parts: [{ outcomes: [bad([3, 6, 8, 12, 13], "The chances of their being alive seem low. Do not predict death (classical Ramal forbids it); only say that their return is not possible."), mid([1, 10, 16], "The person is alive, though unlikely to return home on their own (they must be traced)."), ok([2, 9, 11, 14], "The person is alive and will return home safely.")], otherwise: "Do not make a definite statement about life or death; return is improbable.", otherwiseTone: "info" }],
    check: `Book p. 325 (authority) for the low-chance list (Kabjatul Kharij, Ukla, Humra, Utpatul Kharij, Naki). The Revision's alive-and-returns line for Dakhil/Bayaj agrees with the book's 4.6 and is added.`,
  },
  {
    key: "4.6", house: 4, no: 6, question: "If the person is alive, will they return? Which direction are they in?", formula: [1, 4], book: [325],
    parts: [{ outcomes: [ok([2, 4, 7], "The person is alive; direction: South."), ok([9, 11], "The person is alive; direction: North."), ok([14, 15], "The person is alive; direction: West.")] }],
    check: SAME,
  },
  {
    key: "4.7", house: 4, no: 7, question: "Is the house I live in good for me? Should I change houses?", formula: [1, 4], book: [326],
    parts: [{ outcomes: [ok([1, 2, 4, 8, 9, 11, 14, 15, 16], "The house is good; there is no need to change it.")], otherwise: "It is advisable to change the house.", otherwiseTone: "mid" }],
    check: `Book p. 326 (authority): Lahyan, Kabjatul Dakhil, Jamaat, Humra, Bayaj, Nusratul Dakhil, Utpatul Dakhil, Ijjatama, Tareekh. The Revision's narrower list is not followed.`,
  },
  {
    key: "4.8", house: 4, no: 8, question: "Will my property sell? Will selling bring profit or loss?", formula: [1, 4], book: [326],
    parts: [
      { label: "Will it sell", outcomes: [ok([1, 3, 4, 5, 6, 10, 13, 16], "Selling will be easy.")] },
      { label: "Profit or loss", cast: 2, outcomes: [ok([2, 9, 11, 1, 5, 10, 16], "There will be profit."), mid([4, 15], "There will be neither profit nor loss.")] },
    ],
    check: SAME,
  },
  {
    key: "4.9", house: 4, no: 9, question: "Is there hidden treasure buried in this land?", formula: [1, 4], book: [326],
    parts: [{ outcomes: [ok({ nature: [S, D] }, "Wealth / treasure is buried in that spot.")], otherwise: "There is none.", otherwiseTone: "info" }],
    check: `Book p. 326 (authority): any Sabit or Dakhil figure. The Revision narrows it; not followed.`,
  },
  // ======================================================================== House 8 (notes 8.2.7, book p. 338)
  {
    key: "8.1", house: 8, no: 1, question: "Will I face crises / major troubles?", formula: [1, 8], book: [338],
    parts: [{ outcomes: [bad({ grade: ["ASHUBH"] }, "There is a fear of crises and troubles.")], otherwise: "The rule names crises only for an inauspicious figure; this one is not.", otherwiseTone: "good" }],
    check: SAME,
  },
  {
    key: "8.2", house: 8, no: 2, question: "Will I be able to overcome these crises?", formula: [1, 8], book: [338],
    parts: [{ outcomes: [ok([1, 2, 5, 9, 10, 11, 14, 16], "You will overcome the crisis.")], otherwise: "You will not overcome it." }],
    check: SAME,
  },
  {
    key: "8.3", house: 8, no: 3, question: "Will I receive ancestral property?", formula: [1, 8], book: [338],
    parts: [{ outcomes: [ok([1, 4, 7, 8, 9, 11, 14, 15], "You will receive the property.")] }],
    check: SAME,
  },
  // ======================================================================== House 12 (notes 8.3.6, book pp. 348-349)
  {
    key: "12.1", house: 12, no: 1, question: "Will the prisoner be released from jail?", formula: [1, 12], book: [348],
    parts: [{ outcomes: [ok({ nature: [K, M], grade: ["SHUBH"] }, "The prisoner will be released easily."), mid({ nature: [K, M], grade: ["ASHUBH"] }, "Release will come after difficulty.")], otherwise: "The prisoner will not be released." }],
    check: SAME,
  },
  {
    key: "12.2", house: 12, no: 2, question: "Will foreign travel happen?", formula: [1, 12], book: [348],
    parts: [{ outcomes: [ok({ nature: [K, M], grade: ["SHUBH"] }, "Foreign travel will definitely take place."), mid([3, 6], "Foreign travel will need tremendous effort and persistence.")] }],
    check: SAME,
  },
  {
    key: "12.3", house: 12, no: 3, question: "Will freedom from addiction be achieved?", formula: [1, 12], book: [348],
    parts: [{ outcomes: [ok({ nature: [K, M] }, "The person will break free from the addiction.")], otherwise: "Freedom from addiction will not happen yet." }],
    check: SAME,
  },
  {
    key: "12.4", house: 12, no: 4, question: "Will spiritual progress occur?", formula: [1, 12], book: [348],
    parts: [{ outcomes: [ok([1, 3, 5, 8, 12], "Genuine spiritual advancement will occur.")] }],
    check: SAME,
  },
  {
    key: "12.5", house: 12, no: 5, question: "Will illness trouble me during a long journey?", formula: [1, 12], book: [349],
    parts: [{ outcomes: [bad([7, 8], "Illness will trouble the traveller; it is best to postpone or avoid the journey."), mid([2, 4, 9, 14, 15], "Illness will trouble the traveller, but it will be mild and manageable.")] }],
    check: SAME,
  },
];
