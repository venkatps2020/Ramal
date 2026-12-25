// "Don't mix up" groups: topics that sound alike but belong to different houses. A study aid built from the cheat
// sheet's sources (Houses Summary and the notes' question bank). The tips and examples are memory aids, not book text.

export interface MixItem {
  text: string;
  house: number;
  /** How to tell it apart from the others in its group. */
  detail: string;
  /** A question as a client might put it. */
  example: string;
}

export interface MixGroup {
  name: string;
  tip: string;
  /** How to decide between the houses in the group. */
  how: string;
  items: MixItem[];
}

const item = (text: string, house: number, detail: string, example: string): MixItem => ({ text, house, detail, example });

export const MIX_GROUPS: MixGroup[] = [
  {
    name: "Debts and loans",
    tip: "Ask: whose debt is it, and is it starting, running, hidden or ending?",
    how: "First find out who owes whom. Money of your own coming back is wealth (2). Borrowing and repaying in the open is a struggle, so 6. A liability nobody has seen yet is 8. A debt the father left is 9. Being completely clear at the end is 12.",
    items: [
      item("Will the money I lent come back?", 2, "My own money returning to me.", "My friend borrowed from me last year. Will I get it back?"),
      item("Approval, repayment or restructuring of my loan", 6, "A loan in the open: sanction, instalments, late payment, waiver, debt trap.", "Will the bank approve my home loan?"),
      item("Hidden liabilities: tax penalties, a partner's debts", 8, "A debt you did not see coming.", "Will an old tax demand suddenly surface?"),
      item("Father's old debts", 9, "Listed in House 9 together with the spouse's brothers and sisters.", "Will my father's old borrowings be settled?"),
      item("Becoming completely free of debt", 12, "The final release. House 6 is the struggle; 12 is the exit.", "Will I be totally debt-free by next year?"),
    ],
  },
  {
    name: "Lifespan and death",
    tip: "House 1 is about living. House 8 is about what threatens or ends life.",
    how: "Look at what the person is really asking. How long and how well they will live is 1. A danger, a crisis or what may end life is 8. Where it happens and what is done afterwards is 4.",
    items: [
      item("Total lifespan and vitality", 1, "How long and how strong: the body itself.", "Will I stay healthy into old age?"),
      item("Cause of death, life-threatening danger", 8, "Crisis, fatal risk, dangerous enemies.", "Is this illness a danger to life?"),
      item("Place of death, rituals after death", 4, "Where it happens and what is done after.", "Will the last rites be done properly?"),
    ],
  },
  {
    name: "Dreams",
    tip: "Everyday dream is 3; religious dream is 9.",
    how: "Ask what the dream was about. A dream of daily life, or one that keeps coming back, is 3. A dream of a deity, a saint or a holy place that seems to carry a message is 9.",
    items: [
      item("A recent or recurring dream: warning or nothing?", 3, "Also the bedtime remedy to stop bad dreams.", "I keep dreaming that I am falling. Is it a warning?"),
      item("A religious dream and its divine message", 9, "Goes with religion and Ishta Devata.", "A saint blessed me in a dream. What does it mean?"),
    ],
  },
  {
    name: "Love and marriage",
    tip: "Secret 5, lost 6, open 7, hoped for 8.",
    how: "Ask how open the relationship is. Romance not yet settled is 5. A lover who has left and may return is 6. A spouse or an acknowledged partner is 7. Love only hoped for is 8. A proposal still waiting for its answer is 2.",
    items: [
      item("Love and secret affairs, an old lover's feelings", 5, "Romance, including whether a love marriage succeeds.", "Does the person I like care for me?"),
      item("Return of a lost lover", 6, "The notes mark this as a House 6 overlap.", "Will my partner who walked away come back?"),
      item("Marriage, the spouse, a known affair", 7, "Anything open and settled with the other person.", "Will my marriage be happy?"),
      item("Will I receive someone's love?", 8, "Love that is hoped for and still hidden.", "Will the person I admire ever notice me?"),
      item("Answer awaited to a marriage proposal, choosing between two", 2, "The talks are pending; the marriage itself is 7.", "The other family has not replied yet. Will they agree?"),
    ],
  },
  {
    name: "Education",
    tip: "School 3; stream, results and post-graduate chances 5; higher studies and professions 9.",
    how: "Ask which stage, and what is being asked. Schooling and the student's own effort are 3. Choosing a stream, results and admission are 5. A higher degree or a profession is 9.",
    items: [
      item("School studies and early schooling", 3, "Classes before college.", "How will my child do in primary school?"),
      item("A student's effort, attendance and conduct", 3, "The student's own application.", "Will my son study regularly?"),
      item("Which stream or field to study", 5, "The choice to be made.", "Should she take science or commerce?"),
      item("Exam results, school or college", 5, "How a paper already set turns out.", "Will I pass the board exam?"),
      item("University admission and post-graduation", 5, "Getting a seat for further study.", "Will I get into the university?"),
      item("Higher studies and learning", 9, "Advanced study beyond that.", "Is higher study in my destiny?"),
      item("Professional degree: doctor, lawyer, architect", 9, "The degree that makes a profession.", "Will I qualify as a doctor?"),
    ],
  },
  {
    name: "Exams and tests",
    tip: "Ask what kind of test it is.",
    how: "Ask what passing would give. A skill or licence that needs only your own practice is 3. A contest where others must be beaten is 6. An exam that leads straight to a government post is 10. An ordinary school or college result is 5.",
    items: [
      item("A driving, skill or certification test", 3, "A routine test of my own effort.", "Will I pass my driving test?"),
      item("Competitive exam or interview", 6, "You are beating rivals, so it is the house of enemies.", "Will I be picked over the other candidates?"),
      item("Government job exam", 10, "It is about the career it leads to.", "Will I clear the public service exam?"),
    ],
  },
  {
    name: "Missing and stolen",
    tip: "What is missing, and what do you want to know?",
    how: "First ask whether another person took it. A thing misplaced, or a relative who left, is 4. A servant or small animal that ran off is 6. A theft is 7. If the only question is whether the person is alive, read 9.",
    items: [
      item("A lost item", 4, "A thing missing from home.", "Where is my misplaced ring?"),
      item("Which direction a missing person is, and will they return?", 4, "Also a runaway teenager or missing elder.", "Which way did my uncle go, and will he come home?"),
      item("Is the missing person still alive?", 9, "Only the alive or not question.", "We have had no news for years. Is she alive?"),
      item("A runaway servant or animal", 6, "Servants and small animals.", "Will our runaway goat be found?"),
      item("Stolen goods and the thief", 7, "A theft has another person in it.", "Who took the cash, and will we get it back?"),
    ],
  },
  {
    name: "Property and inheritance",
    tip: "Parents' property 4, someone's will 8, abroad 12.",
    how: "Ask how the property is coming to you. Land and houses in the ordinary way, including family division, are 4. A legacy under someone else's will is 8. Only the money of your share is 2. Property in another country is 12.",
    items: [
      item("Buying, selling or dividing family property", 4, "Land, house, title papers, tenants.", "Should we sell our ancestral land?"),
      item("A will from someone other than parents, endowed land", 8, "Comes through a death or a legacy.", "Will my aunt's will name me?"),
      item("Will I get my rightful share with a loan returned?", 2, "The money side of a share.", "Will my share in cash reach me?"),
      item("Buying property abroad", 12, "Far away means 12.", "Should I buy a flat overseas?"),
    ],
  },
  {
    name: "Parents and uncle",
    tip: "Ramal reverses the Vedic parents.",
    how: "In Ramal the father is 4 and the mother is 10, the reverse of Vedic astrology. The father's brother is 6.",
    items: [
      item("Father", 4, "4 = Father.", "How is my father's health?"),
      item("Mother", 10, "10 = Mother.", "Will my mother recover soon?"),
      item("Father's brother (paternal uncle)", 6, "Listed with enemies and illness.", "Is my uncle doing well?"),
    ],
  },
  {
    name: "Brothers and sisters",
    tip: "Younger is near you (3), elder brings gains (11).",
    how: "Ask whose brother or sister, and whether older or younger. Your own younger one is 3, your own elder one is 11, and your spouse's is 9.",
    items: [
      item("Younger brothers and sisters", 3, "Read with effort and courage.", "Will my younger brother settle down?"),
      item("Elder brothers and sisters", 11, "Read with gains.", "Will my elder sister help me?"),
      item("Spouse's brothers and sisters", 9, "Read with fortune.", "How is my wife's brother?"),
    ],
  },
  {
    name: "Children",
    tip: "Your own child is 5; children who come to you by marriage are 11.",
    how: "Ask how the child is connected to you. Born to you is 5. Joined by marriage is 11. Adoption is 9. The health of a very small child is read from 2.",
    items: [
      item("My own children", 5, "Number, studies, conduct, custody.", "Will we have a child?"),
      item("Step-children, daughter-in-law, son-in-law", 11, "Joined to the family by marriage.", "Will our daughter-in-law settle well?"),
      item("Adopting a child", 9, "Read with fortune and dharma.", "Should we adopt?"),
      item("Well-being of a very small child or infant", 2, "Read with family and small children.", "Is the baby thriving?"),
    ],
  },
  {
    name: "Journeys and moving",
    tip: "Near 3, far inside 9, outside the country 12.",
    how: "Ask how far, and what is moving. A nearby trip is 3, a long one inside the country 9, another country 12. A change of home is 4 and a change of posting is 10.",
    items: [
      item("Short trip", 3, "A day or two, close to home.", "Will my visit to the next town go well?"),
      item("Long journey inside the country", 9, "Far, but in the same country.", "Will my long train journey be safe?"),
      item("Foreign travel and settling abroad", 12, "Any other country.", "Will my visa come through?"),
      item("Changing my house", 4, "A home moves.", "Should we shift to a new flat?"),
      item("Job transfer", 10, "A job moves.", "Will I be transferred?"),
    ],
  },
  {
    name: "Money",
    tip: "Have 2, hidden 8, coming 11, going 12.",
    how: "Ask where the money is now. Already yours is 2. Kept out of sight, or someone else's, is 8. Still to come is 11. Going out is 12.",
    items: [
      item("Money and savings I have", 2, "Savings, goods and valuables in hand.", "Are my savings safe?"),
      item("Spouse's money, hidden money", 8, "Money you cannot see or did not earn.", "Has my husband or wife kept money aside?"),
      item("New gains and income", 11, "Income and profit still on the way.", "Will my income rise?"),
      item("Expenses and losses", 12, "Spending, leakage and loss.", "Why does money keep draining away?"),
    ],
  },
  {
    name: "Enemies and contests",
    tip: "Open 6, contest 7, secret 8, damage done 12.",
    how: "Ask whether you can see the other side. A rival you know is 6. A match with a winner and a loser is 7. A spy or hidden enemy is 8. Loss they have already caused is 12. A result being announced or forecast is 5.",
    items: [
      item("Open enemies and jealous rivals", 6, "A rival you can name.", "Will my jealous colleague be exposed?"),
      item("Who wins a contest, game or election", 7, "A match between two sides.", "Who will win tonight's match?"),
      item("Election results and exit polls", 5, "The announced result and the poll forecast.", "Will the exit poll prove right?"),
      item("Spying and secret enemies", 8, "Someone working out of sight.", "Is someone watching me in secret?"),
      item("Loss caused by hidden enemies", 12, "The damage already being felt.", "Is this loss the work of someone unseen?"),
    ],
  },
  {
    name: "Court",
    tip: "The case runs in 6; the winner shows in 7.",
    how: "One case can need two readings. How the hearings go is 6. Who comes out the winner is 7.",
    items: [
      item("A court case and its proceedings", 6, "How the hearings and process go.", "Will the case drag on?"),
      item("Who finally wins", 7, "The final winner.", "Will I win in the end?"),
    ],
  },
  {
    name: "Health",
    tip: "Illness now 6; hospital and relapse 12.",
    how: "Ask what is being worried about. Everyday strength and constitution are 1. A present illness is 6. Admission to hospital or an old illness returning is 12. A danger to life is 8.",
    items: [
      item("Disease and recovery", 6, "An illness you have now.", "Will this fever pass?"),
      item("Hospital, an old disease returning", 12, "Admission, or an illness returning.", "Will the old trouble come back?"),
      item("My general health and immunity", 1, "The body in ordinary life.", "Will my strength hold up this year?"),
    ],
  },
  {
    name: "News and messages",
    tip: "Gossip and private letters 3; public news and applications 5.",
    how: "Ask whether it is private or public. A personal letter or neighbourhood talk is 3. Public news, a market tip or a formal application is 5.",
    items: [
      item("Reply to my email or letter", 3, "A private message you sent.", "Will my friend answer my email?"),
      item("Truth of gossip and rumours", 3, "Local talk among people you know.", "Is the talk about our neighbour true?"),
      item("Is a viral news story or market tip genuine?", 5, "News or a tip made public.", "Is the report on television genuine?"),
      item("Reply to a public letter or application", 5, "A formal application.", "Will my application be answered?"),
    ],
  },
  {
    name: "Writing",
    tip: "Short writing 3; a whole book 9.",
    how: "Size decides. Articles, letters and earnings from short pieces are 3. Completing a whole book is 9.",
    items: [
      item("Profit from writing and correspondence", 3, "Short pieces and the income from them.", "Will my articles earn anything?"),
      item("Writing a book", 9, "A large, lasting work.", "Will I finish my book?"),
    ],
  },
  {
    name: "Animals",
    tip: "Small 6, large 12.",
    how: "Size decides here too. Small animals and strays are 6. Cows, buffaloes and other large animals are 12.",
    items: [
      item("Small or runaway cattle", 6, "Goats, pets and other small animals.", "Will the lost goat return?"),
      item("Cows, buffaloes and large animals", 12, "Animals too large to carry.", "Should we buy this cow?"),
    ],
  },
];
