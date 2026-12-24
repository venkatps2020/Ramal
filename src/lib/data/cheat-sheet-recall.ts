// Memory aids for the 16-house cheat sheet. Topics are condensed from "Houses Summary.docx" (houses 1-12)
// and the notes' section 3.5 (houses 13-16). The hooks and group names are study aids, not book text.

export interface HouseRecall {
  house: number;
  /** A few words to remember the house by. */
  hook: string;
  topics: string[];
  /** Further items from the house's Grouped Significations, listed on the card only (quizzes use `topics`). */
  more?: string[];
  body: string;
  /** The house it is easily confused with. */
  dontMix?: string;
}

export interface HouseFamily {
  name: string;
  idea: string;
  houses: number[];
  witness: number;
}

export const HOUSE_FAMILIES: HouseFamily[] = [
  { name: "Dharma", idea: "Me, my children, my luck", houses: [1, 5, 9], witness: 13 },
  { name: "Artha", idea: "Money, struggle, work", houses: [2, 6, 10], witness: 14 },
  { name: "Kama", idea: "Effort, partner, gains", houses: [3, 7, 11], witness: 15 },
  { name: "Moksha", idea: "Home, hidden things, letting go", houses: [4, 8, 12], witness: 16 },
];

/** Where education is read (owner ruling 2026-12-24: the Final book wins). A study aid, not book text. */
export const EDUCATION_NOTE =
  "Schooling, student effort and conduct are 3. Choice of stream or field, exam results and post-graduate opportunities are 5. Higher studies and professional degrees (doctor, lawyer, architect) are 9.";

export const EDUCATION_HOUSES = [3, 5, 9];

export const HOUSE_RECALL: HouseRecall[] = [
  { house: 1, hook: "ME", body: "Head, face, brain", topics: ["The person asking", "Health and lifespan", "State of mind", "Success and luck now", "Starting something new", "Honour and reputation", "Government cases"], more: ["Caste and community", "Respect and disrespect", "Buying and selling in business", "Friends and influential people", "Brother's friends", "Leaving home", "Accidents", "Loss from enemies", "Sin and virtue", "Physical description and nature", "Happiness and sorrow", "Present difficulties", "What people think of me", "Confidence, self-respect, self-improvement", "Right path in life", "Lucky planet and day", "Difficult years", "Old age", "Child's long trip"] },
  { house: 2, hook: "MY MONEY", body: "Throat, speech", topics: ["Wealth and savings", "Business profit", "Loan coming back", "Share in family settlement", "Food and medicine", "Family and small children", "Pending marriage talks"], more: ["Friend's father and mother", "Property share", "A lawyer's loyalty", "Lost or stolen objects", "Thyroid", "Spending pattern", "Comparing two people's wealth", "Today's money gain", "Investments and major purchases", "Profit or loss on a sale", "Debt status", "Family financial support", "Safety of valuables", "How money will be spent", "Joint family separating", "Communication and speech", "Accepting a legal brief", "Outcome of a friendship", "Death of spouse, partner or enemy", "Sick person's money", "Secret enemy's brother"], dontMix: "Money you have is 2; new gains and wishes are 11; spending is 12." },
  { house: 3, hook: "MY EFFORT", body: "Shoulders, arms", topics: ["Younger siblings", "Courage and effort", "Short journeys", "Neighbours", "Letters, email, messages", "Truth of rumours", "Writing", "Staff, dreams", "Skill, certification and driving tests"], more: ["Stepmother and stepsiblings", "Friends' children", "Health of the head of the family", "School education (Grades 1–12)", "Student effort, attendance and conduct", "Temple construction", "Daughter's friends", "Illness of the king or national leader", "Branch in a nearby city", "Becoming a writer", "Nature of neighbours", "Affection between siblings"], dontMix: `Younger siblings are 3; elder siblings are 11. ${EDUCATION_NOTE}` },
  { house: 4, hook: "MY HOME", body: "Heart, lungs, liver", topics: ["Father", "House, land, property", "Vehicles", "Buried treasure, water in land", "Crops and trees", "Lost or missing item", "Changing residence", "Place of death"], more: ["Missing person", "Soil and mines", "Well-wishers and ill-wishers", "Old age", "End of a dispute", "Last rites", "Dead person's property and fair division", "Buying or selling property", "Owning property", "Happiness from father"], dontMix: "Father is 4; mother is 10." },
  { house: 5, hook: "MY CHILD, LOVE, STUDY", body: "Back, feet", topics: ["Children", "Stream and field of study", "Exam results", "University admission and post-graduation", "Romance and affairs", "Lottery, shares, gambling", "Election results, exit polls", "Truth of news", "Date of birth", "Rain forecast", "Past-life karma"], more: ["Grandchildren", "Cricket scores", "Feasts and parties", "Hobbies", "Software and technical creation", "Occult success", "Family deity", "Number of children, son or daughter", "Field of study and intellect", "Reply to an email or application", "Murder or accident", "Death of the king or head of the family", "Old lover, love marriage", "Fun and sexuality", "Hidden paternal wealth", "Getting close to the desired person"], dontMix: `Love and secret affairs are 5; marriage is 7. ${EDUCATION_NOTE}` },
  { house: 6, hook: "MY ENEMY AND ILLNESS", body: "Stomach, intestines", topics: ["Disease and recovery", "Open and hidden enemies", "Court cases", "Loans and lending", "Servants, runaway animals", "Black magic, poison", "Paternal uncle", "Injury, childbirth trouble, fraud"], more: ["Small pets (dogs, cats)", "Second wife", "Hard physical labour", "Whether to lend money", "Upcoming obstacles", "Conspiracy exposed", "Revenge", "Finding a good servant or maid", "Co-wife and extramarital affair", "Sinful deeds", "Digital fraud", "Sexual problems"], dontMix: "Court case is 6; who finally wins is 7." },
  { house: 7, hook: "THE OTHER PERSON", body: "Bladder, sexual organs, waist", topics: ["Spouse and marriage", "Divorce, second marriage", "Business partner", "Quarrels and challenges", "Sports, cricket, elections", "Theft and the thief", "Known love affair", "Meeting someone"], more: ["Kidnapping", "Checking an astrologer", "Debates and fights", "Who wins", "Trusting a contact", "War, victory and defeat", "Marrying the chosen person or a foreigner", "Thief's identity and recovering goods", "Communication skills", "Does that person still hate me", "Success of a new work", "A woman's purity (traditional)"], dontMix: "Known affairs are 7; secret ones are 5 and 8." },
  { house: 8, hook: "DANGER AND HIDDEN", body: "Back, genitals, anal area (piles)", topics: ["Death and its cause", "Severe crisis", "Spouse's money", "Inheritance, sudden money", "Debts", "Bribes", "Spying, secret enemies", "Occult knowledge (Ramal, Tantra)"], more: ["Taxes", "Investigations", "Poverty and misery", "Laziness", "Secret love", "Lifespan", "Partner's house and hidden money", "Enemy's property", "Sorrow and danger", "Lottery, others' money", "Receiving someone's love", "Inner intuition", "Will property stay for life"] },
  { house: 9, hook: "MY LUCK", body: "Thighs, eyes", topics: ["Fortune and religion", "Long journeys in the country", "Pilgrimage", "Higher education", "Professional degree (doctor, lawyer, architect)", "Name and fame", "Dream meaning, Ishta Devata", "Spouse's brothers and sisters", "Writing a book", "Distant relatives"], more: ["Grandchildren", "Adoption", "Eye operations", "Father's debt", "Backstabbing", "New Year forecast", "Renouncing the world (sanyas)", "Moral conduct", "Puja and sadhana", "Missing person alive or dead", "Accepting a bet", "Auspicious day, how today goes"], dontMix: `Journey inside the country is 9; abroad is 12. ${EDUCATION_NOTE}` },
  { house: 10, hook: "MY WORK AND MOTHER", body: "Knees", topics: ["Job, career, business", "Mother", "Guru and boss", "Government orders", "Politics", "Promotion and transfer", "Prestige", "Inquiry against you"], more: ["National leaders", "Choosing between two job offers", "Child's illness", "Weather", "Succession", "Rights", "Approval of pending government work", "Starting my own business", "Great-grandson's illness", "Whether to follow advice", "Old age"], dontMix: "Mother is 10; father is 4." },
  { house: 11, hook: "MY GAINS AND WISHES", body: "Bones, calves, ankles", topics: ["Profit and income", "Will my wish come true?", "Friends", "Elder siblings", "Daughter-in-law, son-in-law", "Whose advice to follow", "Lucky colour", "Checking claimed income"], more: ["Step-children", "Mother's wealth", "Group activities", "Willpower", "Father's death", "Progress", "Will help come", "Money of the head of the family", "Government treasury", "Social activities"], dontMix: "If no house fits a wish, use 11." },
  { house: 12, hook: "LOSS AND FAR AWAY", body: "Feet, soles", topics: ["Expenses and losses", "Foreign travel and settling", "Hospital, old disease returning", "Jail and release", "Addictions, freedom from debt", "Spirit affliction", "Spiritual liberation", "Cattle and large animals", "Root cause"], more: ["Passport and visa", "Foreign job", "Foreign spouse", "Widowhood", "Quitting drink or tobacco", "Evil spirits", "Solitude", "Illness on a long journey", "Loss from hidden enemies", "Debts cleared", "Suicide indicators"], dontMix: "Short trip 3, long trip 9, foreign 12." },
  { house: 13, hook: "CHECKS 1-5-9", body: "Parts of 1, 5, 9", topics: ["First witness", "Confirms self, children and luck", "Read on its own, not added to House 1"] },
  { house: 14, hook: "CHECKS 2-6-10", body: "Parts of 2, 6, 10", topics: ["Second witness (the mirror)", "Confirms money, enemies and work", "Read on its own, not added to House 1"] },
  { house: 15, hook: "THE JUDGE", body: "Parts of 3, 7, 11", topics: ["Third witness (the scales)", "Confirms effort, partner and gains", "Filters timing", "Read on its own"] },
  { house: 16, hook: "FINAL OUTCOME", body: "Parts of 4, 8, 12", topics: ["Fourth witness", "Confirms home, crisis and loss", "The future and peace of mind", "Read on its own, not added to House 1"] },
];
