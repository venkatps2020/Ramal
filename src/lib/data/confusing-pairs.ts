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
    name: "Marriage alliance",
    tip: "Talks waiting for an answer 2; whether the wedding happens 7.",
    how: "\"Will this marriage alliance go through?\" can be read two ways, so ask where things stand. If the families have met and you are waiting for the other side to say yes or no, read 2. If you are asking whether the wedding will actually take place, including a proposal brought by a matchmaker, read 7. If it is your own romance turning into marriage, read 5.",
    items: [
      item("They have seen us and have not replied: yes or no?", 2, "The talks are under way and the answer has not come.", "The boy's family has gone quiet after the visit. Will they agree?"),
      item("Will the alliance brought by a relative or broker materialise?", 7, "The question is whether it ends in a marriage.", "Will this marriage alliance go through to the wedding?"),
      item("Will a suitable proposal come this year?", 7, "No match is on the table yet.", "Will my daughter receive a good proposal this year?"),
      item("Will my current romance end in marriage?", 5, "A love relationship that is not yet settled.", "Will we be able to marry each other?"),
      item("Peace in the newly married household", 2, "The family living together after the wedding.", "Will the new bride and the family get along?"),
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
    tip: "Lawyer 2, the case 6, the winner 7, bail 12.",
    how: "One case can need two readings. How the hearings go is 6. Who comes out the winner is 7. Whether your own lawyer is able and loyal is 2. Release on bail or parole is 12.",
    items: [
      item("A court case and its proceedings", 6, "How the hearings and process go.", "Will the case drag on?"),
      item("Who finally wins", 7, "The final winner.", "Will I win in the end?"),
      item("Is my lawyer able and loyal?", 2, "The advocate, not the case itself.", "Is the advocate I hired serious about my case?"),
      item("Bail or parole for a detained person", 12, "Release from custody.", "Will the bail application be approved?"),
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
  {
    name: "Business and work",
    tip: "Own money 2, nearby branch 3, partner 7, livelihood 10, gains 11.",
    how: "Ask which part of the business the question is about: the money made, the place, the other person, the work itself or the loss.",
    items: [
      item("Will my business make a profit?", 2, "Profit and money turnover of the business.", "Will this month's trading be profitable?"),
      item("Will a new branch in a nearby town do well?", 3, "A short distance and your own effort.", "Should we open a shop in the next town?"),
      item("Can I trust my business partner?", 7, "The person across the table.", "Will the partnership work out?"),
      item("Which line of business should I choose?", 10, "Your livelihood and career.", "Should I start a business of my own?"),
      item("Will a new source of income open?", 11, "Money still to come.", "Will my earnings grow from the new contract?"),
    ],
  },
  {
    name: "Father and head of the family",
    tip: "Father himself 4; other matters about him sit elsewhere.",
    how: "The father is read from 4, but some questions about a father or head of the family have their own place. Check what exactly is being asked.",
    items: [
      item("Father's happiness and support", 4, "The father himself.", "Will my father stand by me?"),
      item("Health of the head of the family", 3, "Listed with effort and close surroundings.", "Will the eldest at home stay well?"),
      item("Father's wealth that is hidden from me", 5, "Listed with past merit and inheritance from the father.", "Has my father kept money I do not know of?"),
      item("How much money does my father have?", 11, "Listed with gains and the family treasury.", "Is my father as well off as he says?"),
      item("Will my father's debts be cleared?", 9, "A father's debts are listed with fortune.", "Will the old family borrowing be settled?"),
    ],
  },
  {
    name: "Friends and people around you",
    tip: "Neighbours 3, well-wishers 4, servants 6, strangers 7, friends 11.",
    how: "Ask how you know the person. Where they stand in your life decides the house.",
    items: [
      item("What kind of neighbours are they?", 3, "People living close by.", "Will the new neighbours be helpful?"),
      item("Is this well-wisher genuine or pretending?", 4, "Someone who advises the household.", "Does this family adviser really mean well?"),
      item("Will I find a reliable servant or maid?", 6, "Hired help.", "Will the new maid stay and be honest?"),
      item("Can I trust the person I am about to meet?", 7, "The other party.", "Will meeting this man go well?"),
      item("Will my friends stand by me?", 11, "Friendship and support.", "Will my friend help when I ask?"),
    ],
  },
  {
    name: "Birth and young children",
    tip: "Conception 5, delivery trouble 6, small infant 2, adoption 9.",
    how: "Ask which stage it is: hoping for a child, the delivery, the baby afterwards, or taking a child in.",
    items: [
      item("Will we conceive a child?", 5, "Children and progeny.", "Will we be blessed with a baby?"),
      item("Will there be a complication at the delivery?", 6, "Trouble in childbirth is listed with illness.", "Will the delivery be safe?"),
      item("Is the newborn thriving?", 2, "A very small child or infant.", "Is the baby feeding and growing well?"),
      item("Should we take a child in adoption?", 9, "Adoption is listed with fortune and dharma.", "Will adopting bring us happiness?"),
    ],
  },
  {
    name: "Faith and unseen matters",
    tip: "Deity to worship 5 or 9, black magic 6, occult skill 8, spirits 12.",
    how: "Ask whether it is devotion, harm done to you, a skill you want, or a troubled place.",
    items: [
      item("Will mantra or astrology benefit me?", 5, "Benefit from occult study and worship.", "Will this mantra practice help me?"),
      item("Is black magic being worked against me?", 6, "Harm aimed by an enemy.", "Has someone done something against our family?"),
      item("Will I master Ramal or Tantra?", 8, "Hidden knowledge and intuition.", "Will my readings become accurate?"),
      item("Will my puja and sadhana succeed?", 9, "Religious practice.", "Will the vow I have taken bear fruit?"),
      item("Is a spirit troubling this place?", 12, "Affliction that drains a place.", "Is there something wrong with the new house we rented?"),
    ],
  },
  {
    name: "Sudden and chance money",
    tip: "Today's gain 2, shares and lottery 5, others' money 8, income 11.",
    how: "Ask where the money would come from. Lottery is listed under both 5 and 8: betting and speculation are 5, a windfall of someone else's money is 8.",
    items: [
      item("Will I make money today?", 2, "The daily check before trading.", "Will today's dealings bring cash?"),
      item("Will my shares or betting win?", 5, "Speculation.", "Will this stock rise for me?"),
      item("Will someone else's money suddenly come to me?", 8, "A windfall you did not earn.", "Will an unexpected payout arrive?"),
      item("Will my regular gains rise?", 11, "Income and profit.", "Will I earn more this year?"),
    ],
  },
  {
    name: "Lucky and auspicious",
    tip: "Planet and day for me 1, day for a task 9, colour 11.",
    how: "All three ask about good fortune. Ask what you want to be told.",
    items: [
      item("Which planet and day suit me?", 1, "Fixed to the person asking.", "Which weekday is lucky for me?"),
      item("Is this an auspicious day for important work?", 9, "The timing of an undertaking.", "Is Thursday good for signing?"),
      item("Which colour is lucky for me?", 11, "Listed with wishes and gains.", "What colour should I wear to the meeting?"),
    ],
  },
  {
    name: "Parts of the body",
    tip: "Head 1 down to feet 12.",
    how: "For a complaint in a particular part, read the house of that part, together with 6 for the illness itself. Eyes (9) and the back (5 and 8) break the head-to-foot order.",
    items: [
      item("Head, face and brain", 1, "The top of the body.", "Will the migraine ease?"),
      item("Throat and voice", 2, "Speech is here too.", "Will my voice come back?"),
      item("Shoulders and arms", 3, "Including hands.", "Will the frozen shoulder heal?"),
      item("Heart, lungs and liver", 4, "The chest.", "Is the heart trouble serious?"),
      item("Stomach and intestines", 6, "Digestion.", "Will the stomach pain stop?"),
      item("Bladder and waist", 7, "Including the reproductive parts.", "Will the bladder trouble settle?"),
      item("Piles and the anal area", 8, "The lowest part of the trunk.", "Will the piles be cured?"),
      item("Eyes and thighs", 9, "Eye operations are read here.", "Will the eye operation succeed?"),
      item("Knees", 10, "Joints of the knee.", "Will the knee pain go?"),
      item("Calves and ankles", 11, "Bones of the lower leg.", "Will the ankle mend?"),
      item("Feet and soles", 12, "The lowest part.", "Will the heel pain clear?"),
    ],
  },
  {
    name: "Rain and crops",
    tip: "Harvest 4, rainfall 5, weather on an event day 10.",
    how: "Ask what the weather is wanted for. A crop, its yield or damage to it is 4. Whether enough rain will fall is 5. The weather for a function or outing is 10. The quick check for a visitor, will it rain today, is 2.",
    items: [
      item("Harvest, and damage to standing crops", 4, "The land and what grows on it.", "Will our crop survive the unseasonal rain?"),
      item("Enough rain to fill lakes and reservoirs", 5, "A rainfall forecast.", "Will the monsoon fill our lake this year?"),
      item("Weather for an outdoor event", 10, "The surroundings on the day.", "Will it stay dry for our function?"),
      item("Quick check: will it rain locally today?", 2, "Asked along with whether the visitor has eaten.", "Is it going to rain here today?"),
    ],
  },
  {
    name: "Medicine and surgery",
    tip: "Medicine 2, operate now 8, eye surgery 9, choice of hospital 12.",
    how: "Ask what is to be decided. Whether a medicine suits you is 2. Going ahead with an operation now, or a wrong diagnosis, is 8. Eye surgery is 9 and knee surgery is 10. Which hospital to choose is 12.",
    items: [
      item("Does this medicine suit me?", 2, "The medicine or treatment being taken.", "Are these tablets right for me?"),
      item("Should the surgery be done now?", 8, "The decision to operate and its risk.", "Is it wise to operate this month?"),
      item("Is the diagnosis wrong?", 8, "A second opinion on a serious finding.", "Could the report be mistaken?"),
      item("Date and result of an eye operation", 9, "The eyes belong here.", "Is Friday good for my cataract operation?"),
      item("Knee replacement or knee operation", 10, "The knees belong here.", "Will I walk without pain after the knee operation?"),
      item("Is this the right hospital?", 12, "Hospitals and admission.", "Should I be treated at this hospital?"),
    ],
  },
  {
    name: "Papers and approvals",
    tip: "Local paper 3, property papers 4, marriage papers 7, government order 10.",
    how: "Ask what the paper is for. Routine local paperwork or an agreement signed near home is 3. Title and registry of property are 4. A marriage registration or a commercial contract is 7. A government order or a trade licence is 10. Residency abroad is 12.",
    items: [
      item("Routine local paperwork, an affidavit or local agreement", 3, "Everyday papers close to home.", "Will the municipal office clear my form?"),
      item("Property title, mutation and registry", 4, "Papers that go with land or a house.", "Will the flat be registered in my name?"),
      item("Marriage registration", 7, "Papers that go with a marriage.", "Will our marriage be registered without objection?"),
      item("Terms of a commercial contract", 7, "The bargain with the other party.", "Will the contract terms go in my favour?"),
      item("Government order, sanction or trade licence", 10, "Given by an authority.", "Will my trade permit be granted?"),
      item("Permanent residency or a permit to work abroad", 12, "Another country means 12.", "Will my residency application be approved?"),
    ],
  },
  {
    name: "Honour and reputation",
    tip: "Respect to me 1, family name 2, lasting fame 9, public standing 10.",
    how: "Ask whose name is at stake and in what setting. Respect or insult to yourself in a matter is 1. The good name of the family is 2. Fame for righteous conduct is 9. Standing in work and public life is 10.",
    items: [
      item("Will I be respected or humiliated in this matter?", 1, "The person asking.", "Will they treat me with respect at the meeting?"),
      item("The family's good name", 2, "Family values and lineage.", "Will our family name stay clean?"),
      item("Lasting fame for good conduct", 9, "Goes with dharma and fortune.", "Will my charitable work be remembered?"),
      item("Professional and public reputation", 10, "Standing that comes from work or office.", "Will my standing at work survive this?"),
    ],
  },
];

/** Sub-headings for the groups. Both the headings and the groups under them are shown in alphabetical order. */
const HEADINGS: Record<string, string[]> = {
  "Disputes and contests": ["Court", "Enemies and contests"],
  "Education and writing": ["Education", "Exams and tests", "Writing"],
  "Faith, dreams and luck": ["Dreams", "Faith and unseen matters", "Lucky and auspicious"],
  "Family and children": ["Birth and young children", "Brothers and sisters", "Children", "Father and head of the family", "Parents and uncle"],
  "Health and life": ["Health", "Lifespan and death", "Medicine and surgery", "Parts of the body"],
  "Love and marriage": ["Love and marriage", "Marriage alliance"],
  "Money and property": ["Debts and loans", "Money", "Property and inheritance", "Sudden and chance money"],
  "Travel and missing things": ["Journeys and moving", "Missing and stolen"],
  "Work, people and daily life": ["Animals", "Business and work", "Friends and people around you", "Honour and reputation", "News and messages", "Papers and approvals", "Rain and crops"],
};

const byName = (a: string, b: string) => a.localeCompare(b);

export const MIX_SECTIONS: { heading: string; groups: MixGroup[] }[] = Object.keys(HEADINGS)
  .sort(byName)
  .map((heading) => ({ heading, groups: [...HEADINGS[heading]].sort(byName).map((name) => MIX_GROUPS.find((g) => g.name === name)!) }));
