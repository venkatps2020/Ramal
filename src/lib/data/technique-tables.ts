// Direct-technique interpretation tables from Ramal_Shastra_Notes_Final.docx (Ch 5-8). Text is transcribed from the
// notes' tables; each row applies when the figure in the inspected house is one of `ids` (Sthir Kundali numbers).
// Hand-transcribed (the source cells mix card lists and prose), checked by technique-tables.test.ts.

/** Figure categories used throughout Ch 5-8 (Shubh/Ashubh x nature), as card numbers. */
export const CATEGORY = {
  shubhKharij: [1, 10],
  ashubhKharij: [3, 12],
  shubhDakhil: [2, 11, 14],
  ashubhDakhil: [7],
  shubhSabit: [4, 9, 15],
  ashubhSabit: [8],
  munqalib: [5, 6, 13, 16],
} as const;

export interface TechRow {
  ids: number[];
  text: string;
}
export interface Technique {
  key: string;
  /** Reading when the figure matches no row (the notes list rows for only some figures). */
  absent?: string;
  title: string;
  section: string;
  rows: TechRow[];
}

const all = (...c: ReadonlyArray<readonly number[]>) => c.flat();
const C = CATEGORY;

export const TECHNIQUES: Technique[] = [
  {
    key: "H5_PREGNANCY",
    title: "Childbirth & pregnancy (Direct H5)",
    section: "5.2",
    rows: [
      { ids: all(C.shubhDakhil, C.shubhSabit), text: "Child will be born easily with minimal effort; very healthy fetal growth in the mother's womb." },
      { ids: all(C.ashubhDakhil, C.ashubhSabit), text: "Child will be born, but only after significant effort and struggle." },
      { ids: all(C.shubhKharij, C.ashubhKharij), text: "Risk of miscarriage or later separation from the child; IVF may be suggested." },
      { ids: [...C.munqalib], text: "Pregnancy will last shorter than expected / conception expectations won't materialize naturally; IVF may be suggested." },
    ],
  },
  {
    key: "H5_CUSTODY",
    title: "Child custody in divorce (Direct H5)",
    section: "5.2",
    rows: [
      { ids: all(C.shubhKharij, C.ashubhKharij), text: "Kharij: Full custody + visiting rights + physical connection." },
      { ids: all(C.shubhSabit, C.ashubhSabit), text: "Sabit: Limited visiting rights only." },
      { ids: [...C.munqalib], text: "Munqalib: No rights at all ('forget the child')." },
      { ids: all(C.shubhDakhil, C.ashubhDakhil), text: "Dakhil: Child returns back to you (applies while both parents live)." },
    ],
  },
  {
    key: "H6_RECOVERY",
    title: "Health recovery (Direct H6, Technique A)",
    section: "6.2",
    rows: [
      { ids: [...C.shubhDakhil], text: "Severe: the illness is definitely present and is dangerous/serious." },
      { ids: [...C.shubhKharij], text: "Patient will recover quickly." },
      { ids: [...C.shubhSabit], text: "Patient will get well after a few days following proper treatment." },
      { ids: [...C.munqalib], text: "Health will keep fluctuating up and down (unstable, no guarantee)." },
      { ids: [3, 7, 8, 12], text: "No recovery: leave the patient to their fate." },
    ],
  },
  {
    key: "H6_DELIVERY",
    title: "Delivery type (Direct H6, Technique B)",
    section: "6.2",
    rows: [
      { ids: all(C.shubhKharij, C.shubhSabit), text: "Normal delivery will take place smoothly (any Shubh figure indicates uncomplicated delivery)." },
      { ids: [...C.shubhDakhil], text: "Easy, uncomplicated C-section delivery." },
      { ids: [3, 12, 8, 5, 6, 13, 16], text: "Baby will be delivered through a complicated operation (partial or direct C-section with complications)." },
      { ids: [3, 7, 8, 12], text: "Problems/complications will arise even during a C-section." },
    ],
  },
  {
    key: "H6_BLACK_MAGIC",
    title: "Black magic (Direct H6, Technique C)",
    section: "6.2",
    absent: "Black magic is not indicated: the figure in House 6 is not one of 3, 8, 9, 12, 13 or 16.",
    rows: [{ ids: [3, 8, 9, 12, 13, 16], text: "High chances that black magic / sorcery has been performed on the querent." }],
  },
  {
    key: "H7_LOYALTY",
    title: "Spouse loyalty (Direct H7, Technique A)",
    section: "7.2",
    rows: [
      { ids: [2, 5, 12, 16], text: "Loyal, compatible & cooperative." },
      { ids: [1, 3, 6, 10, 13], text: "Non-cooperative & quarrelsome." },
      { ids: [4, 7, 8, 9, 11, 14, 15], text: "Average / moderate ('so-so'): just as you are, so they are." },
    ],
  },
  {
    key: "H7_DIRECTION",
    title: "Partner's direction (Direct H7, Technique B)",
    section: "7.2",
    rows: [
      { ids: [1, 3, 10, 12], text: "East (Purva)." },
      { ids: [2, 4, 6, 13], text: "South (Dakshin)." },
      { ids: [5, 8, 14, 15], text: "West (Paschim)." },
      { ids: [7, 9, 11, 16], text: "North (Uttar)." },
    ],
  },
  {
    key: "H7_INLAWS",
    title: "In-laws (Direct H7, Technique C)",
    section: "7.2",
    rows: [
      { ids: [1, 11], text: "Gentle & very good." },
      { ids: [4, 15], text: "Polished & cultured." },
      { ids: [5, 14], text: "Modern & progressive." },
      { ids: [2, 10], text: "Egoistic / arrogant." },
      { ids: [6, 7], text: "Wicked / sinful." },
      { ids: [8, 13], text: "Aggressive." },
      { ids: [9, 16], text: "Possessive." },
      { ids: [3, 12], text: "Selfish / unkind / mean-minded." },
    ],
  },
  {
    key: "H4_PROPERTY_DIVISION",
    title: "Property division outcome (Direct H4)",
    section: "8.1",
    rows: [
      { ids: [...C.shubhDakhil], text: "You will receive MORE than your expectation." },
      { ids: [...C.shubhSabit], text: "You will get an EQUAL and fair share, whatever you rightfully deserve." },
      { ids: [...C.munqalib], text: "You will get LESS; injustice will happen to you." },
      { ids: [...C.shubhKharij], text: "You will get your share, but voluntarily sacrifice/give it up for siblings ('Keep it, I don't want it')." },
      { ids: [...C.ashubhKharij], text: "Severe quarrels and fighting; nothing comes into your hand." },
      { ids: all(C.ashubhDakhil, C.ashubhSabit), text: "Extreme difficulty; chances of receiving a share are very low." },
    ],
  },
  {
    key: "H4_LOST_ITEM",
    title: "Lost item location (Direct H4, Technique B)",
    section: "8.1",
    rows: [
      { ids: [2, 4, 7, 8, 9, 11, 14, 15], text: "Dakhil/Sabit: the item is still inside your house, office, or parked car." },
      { ids: [1, 3, 5, 6, 10, 12, 13, 16], text: "Munqalib/Kharij: the item disappeared / was taken outside or stolen." },
    ],
  },
  {
    key: "H4_FATHER",
    title: "Father's health & wealth (Direct H4, Technique C)",
    section: "8.1",
    rows: [
      { ids: [1, 10], text: "Health very good." },
      { ids: [2, 11, 14], text: "Both health & wealth very good." },
      { ids: [3, 12], text: "Health crucial, finances bad." },
      { ids: [7, 5, 6, 13, 16], text: "Average." },
      { ids: [4, 8, 9, 15], text: "Sabit: judge by the figure." },
    ],
  },
  {
    key: "H4_CROP",
    title: "Crop cultivation yield (Direct H4, Technique D)",
    section: "8.1",
    rows: [
      { ids: [1, 10], text: "Abundant crop." },
      { ids: [3, 12], text: "Less than expected." },
      { ids: [4, 8, 9, 15, 5, 6, 13, 16], text: "Moderate." },
      { ids: [2, 11, 14], text: "Less than last year." },
      { ids: [7], text: "Entire crop ruined." },
    ],
  },
  {
    key: "H4_DEATH_MANNER",
    title: "Manner & place of death (Direct H4, Technique E; suicide not covered)",
    section: "8.1",
    rows: [
      { ids: [1, 10], text: "Peaceful/painless death (e.g., sleep heart attack) OUTSIDE own home." },
      { ids: [3, 12], text: "Death in HOSPITAL after physical trauma/surgery/accident." },
      { ids: [4, 8, 9, 15], text: "Death after prolonged/long illness (home or hospital)." },
      { ids: [2, 11, 14], text: "Sudden, unexpected death in one stroke without prior illness." },
      { ids: [7], text: "Gradual multi-organ failure in HOSPITAL (ICU decision guide)." },
      { ids: [...C.munqalib], text: "Death immediately after hospital discharge upon returning home." },
    ],
  },
  {
    key: "H8_MODE",
    title: "Mode of passing (Direct H8; suicide not covered)",
    section: "8.2",
    rows: [
      { ids: [...C.shubhKharij], text: "Natural death in old age." },
      { ids: [...C.ashubhKharij], text: "Death at mature age after health decline in hospital." },
      { ids: [...C.shubhDakhil], text: "Death after writhing/suffering from uncured illness." },
      { ids: [...C.ashubhDakhil], text: "Great suffering, gradual one-by-one organ failure." },
      { ids: [...C.shubhSabit], text: "Great suffering after long illness." },
      { ids: [...C.ashubhSabit], text: "Even more severe suffering after prolonged illness." },
      { ids: [...C.munqalib], text: "Sudden spike in disease leading to death." },
    ],
  },
  {
    key: "H8_CAUSE",
    title: "Exact cause of death / fatal risk (Direct H8)",
    section: "8.2",
    rows: [
      { ids: [1, 13], text: "Internal disorder in one's own body (#13 witness maps to #1)." },
      { ids: [2], text: "Severe tension/stress regarding wealth, money, or family matters." },
      { ids: [3], text: "Relatives/siblings worry or hormonal disorder." },
      { ids: [4, 14], text: "Father-related stress, home/property issue, or earthquake (#14 witness maps to #4)." },
      { ids: [5], text: "Tension regarding children/friends, or wrong medical diagnosis/treatment (e.g., cancer treated as TB)." },
      { ids: [6], text: "Prolonged disease, killed by or tension from enemies, or harm from a servant." },
      { ids: [7, 15], text: "Tension of spouse, debt, or road accident (#15 witness maps to #7)." },
      { ids: [8], text: "Spouse's debt tension, road accident, quarrel over ancestral inheritance, or surgical complication." },
      { ids: [9], text: "Panic attack or massive travel/aviation accident (e.g., plane crash)." },
      { ids: [10, 16], text: "Tension regarding mother, fear of government/king, or lightning strike (#16 witness maps to #10)." },
      { ids: [11], text: "Tension from daughter-in-law, son-in-law, or friends." },
      { ids: [12], text: "Natural calamity (earthquake, sea flood), judicial death penalty, or police encounter." },
    ],
  },
  {
    key: "H12_ROOT_CAUSE",
    title: "Root cause blocking growth (Direct H12)",
    section: "8.3",
    absent: "The notes name a root cause only when House 12 holds figure 1, 2, 3, 6, 7 or 9; this figure is not one of them, so no single cause is pointed to.",
    rows: [
      { ids: [1], text: "You yourself (your own decisions, nature, or actions) are the primary cause of your problem." },
      { ids: [2], text: "Money, wealth, or family finances are the root cause blocking your growth." },
      { ids: [3], text: "Lack of personal effort/courage or issues involving your younger siblings are responsible." },
      { ids: [6], text: "Ongoing illness/disease, debts, or open enemies are preventing you from moving forward." },
      { ids: [7], text: "Your life partner, spouse, or business partner is responsible for the problem." },
      { ids: [9], text: "Your luck/fortune factor, religious/dharmic lapses, or father-related matters are the root cause." },
    ],
  },
  {
    key: "H3_STUDENT_BEHAVIOR",
    title: "Student behavior & recommended stream (Direct H3, Technique B)",
    section: "7.1",
    rows: [
      { ids: [...C.shubhKharij], text: "Active in debates/singing/social work; bunks lectures -> Humanities (Social Science, Psychology)." },
      { ids: [...C.ashubhKharij], text: "Hangs out with friends, bunks classes, gets fines -> Easy / Vocational subjects." },
      { ids: [...C.shubhDakhil], text: "Very punctual, sincere, well-behaved -> Commerce & Science (excels in Mathematics)." },
      { ids: [...C.ashubhDakhil], text: "Mischievous, troubles friends/teachers, insincere -> Commerce or Science with Biology (NO Maths)." },
      { ids: [...C.shubhSabit], text: "Very focused, obedient, strong performer -> Engineering or Technical subjects." },
      { ids: [...C.ashubhSabit], text: "Sincere & smart, but misunderstood/blamed by teachers -> Technical or Humanities." },
      { ids: [...C.munqalib], text: "Low / irregular attendance -> Arts, History, and Geography." },
    ],
  },
  {
    key: "H3_DREAM",
    title: "Meaning of a dream (Fixed Card #3 + H1 + H3)",
    section: "7.1",
    rows: [
      { ids: [...C.shubhKharij], text: "Dream signifies end of life's problems; existing illness goes away; upcoming work favorable." },
      { ids: [...C.ashubhKharij], text: "Dream will yield a favorable result after some time." },
      { ids: [...C.shubhDakhil], text: "Dream has NO meaning at all: nothing seen in the dream will happen." },
      { ids: [...C.ashubhDakhil], text: "If the dream was bad (e.g., accident), strong chances of that bad event actually happening." },
      { ids: all(C.shubhSabit, C.ashubhSabit), text: "If something bad was seen in the dream, it will definitely happen." },
      { ids: [...C.munqalib], text: "Only a part of the dream will come true / complete." },
    ],
  },
  {
    key: "ROMANTIC_FIRST_CARD",
    title: "Romantic feelings (single-card H1 rule: the 1st card drawn)",
    section: "5.1",
    rows: [
      { ids: [2, 11, 14], text: "Wonderful: that person loves you very much." },
      { ids: [5, 16], text: "Feelings are flexible/unstable: sometimes they will love a lot, sometimes not at all." },
      { ids: [4, 8, 9, 15], text: "Their love will gradually increase over time." },
      { ids: [1, 3, 6, 7, 10, 12, 13], text: "Rejected: there is no romantic love at all ('We are just very good friends')." },
    ],
  },
  {
    key: "H3_EXAM",
    title: "Examination performance (Direct H3, Technique C)",
    section: "7.1",
    rows: [
      { ids: [...C.shubhKharij], text: "Term exam marks poor, but Final exam marks good." },
      { ids: [...C.ashubhKharij], text: "Exam result spoiled due to illness." },
      { ids: [...C.shubhDakhil], text: "Good performance in both Term and Final exams." },
      { ids: [...C.ashubhDakhil], text: "Poor performance in both Term and Final exams." },
      { ids: [...C.shubhSabit], text: "Outstanding performance, exceeds expectations." },
      { ids: [...C.ashubhSabit], text: "Smart child, yet result poor or denied due benefit." },
      { ids: [...C.munqalib], text: "High chances of repeat / re-examination." },
    ],
  },
];

export function techniqueByKey(key: string): Technique {
  const t = TECHNIQUES.find((x) => x.key === key);
  if (!t) throw new Error(`Unknown technique ${key}`);
  return t;
}

/** Every row matching figure `id` in technique `key` (a figure can match two rows where the notes' categories overlap). */
export function techniqueRows(key: string, id: number): TechRow[] {
  return techniqueByKey(key).rows.filter((r) => r.ids.includes(id));
}
