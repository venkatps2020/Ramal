// "Don't mix up" groups: topics that sound alike but belong to different houses. A study aid built from the same
// sources as the cheat sheet (Houses Summary and the notes), not book text.

export interface MixItem {
  text: string;
  /** More than one house means the sources share the topic: shown in the table, never asked in the quiz. */
  houses: number[];
}

export interface MixGroup {
  name: string;
  items: MixItem[];
}

const item = (text: string, ...houses: number[]): MixItem => ({ text, houses });

export const MIX_GROUPS: MixGroup[] = [
  { name: "Love and marriage", items: [item("Love and secret affairs", 5), item("Marriage and the spouse", 7), item("Marriage talks still awaiting an answer", 2)] },
  { name: "Parents and uncle", items: [item("Father", 4), item("Mother", 10), item("Father's brother (paternal uncle)", 6)] },
  { name: "Brothers and sisters", items: [item("Younger brothers and sisters", 3), item("Elder brothers and sisters", 11), item("Spouse's brothers and sisters", 9)] },
  { name: "Journeys", items: [item("Short trip", 3), item("Long journey inside the country", 9), item("Foreign travel and settling abroad", 12)] },
  { name: "Money", items: [item("Money and savings I have", 2), item("Spouse's money, hidden money", 8), item("New gains and income", 11), item("Expenses and losses", 12)] },
  { name: "Loans and debt", items: [item("Will the money I lent come back?", 2), item("Should I take or give a loan?", 6), item("Becoming free of debt", 12), item("Debts", 6, 8)] },
  { name: "Enemies and contests", items: [item("Open enemies", 6), item("Who wins a contest, game or election", 7), item("Spying and secret enemies", 8), item("Loss caused by hidden enemies", 12)] },
  { name: "Court", items: [item("A court case and its proceedings", 6), item("Who finally wins", 7)] },
  { name: "Health", items: [item("Disease and recovery", 6), item("Hospital, an old disease returning", 12), item("Lifespan", 1, 8)] },
  { name: "Death", items: [item("Cause of death", 8), item("Place of death, rituals after death", 4)] },
  { name: "Study", items: [item("School studies and exams", 5), item("Higher education", 9)] },
  { name: "Writing", items: [item("Letters, email and profit from writing", 3), item("Writing a book", 9)] },
  { name: "Missing and stolen", items: [item("A lost item", 4), item("A runaway servant or animal", 6), item("Stolen goods and the thief", 7)] },
  { name: "Animals", items: [item("Small or runaway cattle", 6), item("Cows, buffaloes and large animals", 12)] },
  { name: "Dreams", items: [item("Dreams (the notes' dream method is House 3; dream meaning is also listed in House 9)", 3, 9)] },
];
