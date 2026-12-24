// "Don't mix up" groups: topics that sound alike but belong to different houses. A study aid built from the cheat
// sheet's sources (Houses Summary and the notes' question bank). The tips are memory aids, not book text.

export interface MixItem {
  text: string;
  house: number;
  /** How to tell it apart from the others in its group. */
  detail?: string;
}

export interface MixGroup {
  name: string;
  tip: string;
  items: MixItem[];
}

const item = (text: string, house: number, detail?: string): MixItem => ({ text, house, detail });

export const MIX_GROUPS: MixGroup[] = [
  {
    name: "Debts and loans",
    tip: "Ask: whose debt is it, and is it starting, running, hidden or ending?",
    items: [
      item("Will the money I lent come back?", 2, "My own money returning to me."),
      item("Approval, repayment or restructuring of my loan", 6, "A loan in the open: sanction, instalments, late payment, waiver, debt trap."),
      item("Hidden liabilities: tax penalties, a partner's debts", 8, "A debt you did not see coming."),
      item("Father's old debts", 9, "Listed in House 9 together with the spouse's brothers and sisters."),
      item("Becoming completely free of debt", 12, "The final release. House 6 is the struggle; 12 is the exit."),
    ],
  },
  {
    name: "Lifespan and death",
    tip: "House 1 is about living. House 8 is about what threatens or ends life.",
    items: [
      item("Total lifespan and vitality", 1, "How long and how strong: the body itself."),
      item("Cause of death, life-threatening danger", 8, "Crisis, fatal risk, dangerous enemies."),
      item("Place of death, rituals after death", 4, "Where it happens and what is done after."),
    ],
  },
  {
    name: "Dreams",
    tip: "Everyday dream is 3; religious dream is 9.",
    items: [
      item("A recent or recurring dream: warning or nothing?", 3, "Also the bedtime remedy to stop bad dreams."),
      item("A religious dream and its divine message", 9, "Goes with religion and Ishta Devata."),
    ],
  },
  {
    name: "Love and marriage",
    tip: "Secret 5, lost 6, open 7, hoped for 8.",
    items: [
      item("Love and secret affairs, an old lover's feelings", 5, "Romance, including whether a love marriage succeeds."),
      item("Return of a lost lover", 6, "The notes mark this as a House 6 overlap."),
      item("Marriage, the spouse, a known affair", 7, "Anything open and settled with the other person."),
      item("Will I receive someone's love?", 8, "Love that is hoped for and still hidden."),
      item("Answer awaited to a marriage proposal, choosing between two", 2, "The talks are pending; the marriage itself is 7."),
    ],
  },
  {
    name: "Education",
    tip: "School 3; stream, results and post-graduate chances 5; higher studies and professions 9.",
    items: [
      item("School studies and early schooling", 3),
      item("A student's effort, attendance and conduct", 3),
      item("Which stream or field to study", 5),
      item("Exam results, school or college", 5),
      item("University admission and post-graduation", 5),
      item("Higher studies and learning", 9),
      item("Professional degree: doctor, lawyer, architect", 9),
    ],
  },
  {
    name: "Exams and tests",
    tip: "Ask what kind of test it is.",
    items: [
      item("A driving, skill or certification test", 3, "A routine test of my own effort."),
      item("Competitive exam or interview", 6, "You are beating rivals, so it is the house of enemies."),
      item("Government job exam", 10, "It is about the career it leads to."),
    ],
  },
  {
    name: "Missing and stolen",
    tip: "What is missing, and what do you want to know?",
    items: [
      item("A lost item", 4, "A thing missing from home."),
      item("Which direction a missing person is, and will they return?", 4, "Also a runaway teenager or missing elder."),
      item("Is the missing person still alive?", 9, "Only the alive or not question."),
      item("A runaway servant or animal", 6, "Servants and small animals."),
      item("Stolen goods and the thief", 7, "A theft has another person in it."),
    ],
  },
  {
    name: "Property and inheritance",
    tip: "Parents' property 4, someone's will 8, abroad 12.",
    items: [
      item("Buying, selling or dividing family property", 4, "Land, house, title papers, tenants."),
      item("A will from someone other than parents, endowed land", 8, "Comes through a death or a legacy."),
      item("Will I get my rightful share with a loan returned?", 2, "The money side of a share."),
      item("Buying property abroad", 12, "Far away means 12."),
    ],
  },
  {
    name: "Parents and uncle",
    tip: "Ramal reverses the Vedic parents.",
    items: [
      item("Father", 4, "4 = Father."),
      item("Mother", 10, "10 = Mother."),
      item("Father's brother (paternal uncle)", 6),
    ],
  },
  {
    name: "Brothers and sisters",
    tip: "Younger is near you (3), elder brings gains (11).",
    items: [
      item("Younger brothers and sisters", 3),
      item("Elder brothers and sisters", 11),
      item("Spouse's brothers and sisters", 9),
    ],
  },
  {
    name: "Children",
    tip: "Your own child is 5; children who come to you by marriage are 11.",
    items: [
      item("My own children", 5, "Number, studies, conduct, custody."),
      item("Step-children, daughter-in-law, son-in-law", 11, "Joined to the family by marriage."),
      item("Adopting a child", 9),
      item("Well-being of a very small child or infant", 2),
    ],
  },
  {
    name: "Journeys and moving",
    tip: "Near 3, far inside 9, outside the country 12.",
    items: [
      item("Short trip", 3),
      item("Long journey inside the country", 9),
      item("Foreign travel and settling abroad", 12),
      item("Changing my house", 4, "A home moves."),
      item("Job transfer", 10, "A job moves."),
    ],
  },
  {
    name: "Money",
    tip: "Have 2, hidden 8, coming 11, going 12.",
    items: [
      item("Money and savings I have", 2),
      item("Spouse's money, hidden money", 8),
      item("New gains and income", 11),
      item("Expenses and losses", 12),
    ],
  },
  {
    name: "Enemies and contests",
    tip: "Open 6, contest 7, secret 8, damage done 12.",
    items: [
      item("Open enemies and jealous rivals", 6),
      item("Who wins a contest, game or election", 7, "A match between two sides."),
      item("Election results and exit polls", 5, "The announced result and the poll forecast."),
      item("Spying and secret enemies", 8),
      item("Loss caused by hidden enemies", 12),
    ],
  },
  {
    name: "Court",
    tip: "The case runs in 6; the winner shows in 7.",
    items: [
      item("A court case and its proceedings", 6),
      item("Who finally wins", 7),
    ],
  },
  {
    name: "Health",
    tip: "Illness now 6; hospital and relapse 12.",
    items: [
      item("Disease and recovery", 6),
      item("Hospital, an old disease returning", 12),
      item("My general health and immunity", 1),
    ],
  },
  {
    name: "News and messages",
    tip: "Gossip and private letters 3; public news and applications 5.",
    items: [
      item("Reply to my email or letter", 3),
      item("Truth of gossip and rumours", 3),
      item("Is a viral news story or market tip genuine?", 5),
      item("Reply to a public letter or application", 5),
    ],
  },
  {
    name: "Writing",
    tip: "Short writing 3; a whole book 9.",
    items: [
      item("Profit from writing and correspondence", 3),
      item("Writing a book", 9),
    ],
  },
  {
    name: "Animals",
    tip: "Small 6, large 12.",
    items: [
      item("Small or runaway cattle", 6),
      item("Cows, buffaloes and large animals", 12),
    ],
  },
];
