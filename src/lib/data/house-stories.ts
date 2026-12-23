// Memory stories and card pictures for the cheat sheet. Study aids written for recall, not book text. Each scene
// uses only that house's topics from cheat-sheet-recall.ts. *Words* between asterisks are underlined on screen.

export interface CardStory {
  picture: string;
  line: string;
}

/** One picture and one sentence per house, in house order 1-16. */
export const CARD_STORIES: CardStory[] = [
  { picture: "🪞", line: "I look in the mirror and ask: how are my *head*, my *health* and my *honour*?" },
  { picture: "💰", line: "I open my *money* box, then *eat* and *talk* with my *family*." },
  { picture: "✉️", line: "I *shoulder* my bag and *walk* to my *younger brother* with a *letter*." },
  { picture: "🏠", line: "*Father* sits in our *house*; the *land*, the *car* and a *buried pot* are his corner." },
  { picture: "🪁", line: "My *child* flies a kite after the *exam*, while two *lovers* whisper behind the school." },
  { picture: "🤒", line: "I fall *sick*, an *enemy* takes me to *court*, and *uncle* *lends* me money." },
  { picture: "💍", line: "My *spouse* stands across from me like a rival captain in a *match*." },
  { picture: "🔒", line: "A locked trunk holds a *death* paper, *hidden money* and a *spy's* note." },
  { picture: "🛕", line: "I ride a *long road* to the *temple*, carrying a *book* and a *dream*." },
  { picture: "💼", line: "*Mother* packs my lunch as I go to meet the *boss* for *promotion*." },
  { picture: "🎁", line: "My *elder sister* and *friends* share my *profit*, and my *wish* comes true." },
  { picture: "✈️", line: "My wallet *empties* as the *plane* leaves, past the *hospital* and the *jail*." },
  { picture: "👁️", line: "The first witness watches *me*, my *child* and my *luck*." },
  { picture: "🪙", line: "The second witness counts my *money*, my *enemies* and my *work*." },
  { picture: "⚖️", line: "The *judge* holds the scales over *effort*, *partner* and *gains*." },
  { picture: "🏁", line: "The *finish* flag: how *home*, *crisis* and *loss* finally end." },
];

export interface Scene {
  picture: string;
  label: string;
  text: string;
}

export interface Story {
  title: string;
  how: string;
  scenes: Scene[];
}

const scene = (picture: string, label: string, text: string): Scene => ({ picture, label, text });

export const STORIES: Story[] = [
  {
    title: "Story 1: Ravi's long day (Houses 1 to 12 in order)",
    how: "Picture yourself as Ravi and replay the day with your eyes closed.",
    scenes: [
      scene("🪞", "House 1", "Ravi wakes and looks at his *face* in the mirror. His *head* is heavy. He wonders about his *health*, *how long he will live*, his *state of mind*, his *honour*, a *government case* and whether today is *lucky* for a *new start*."),
      scene("💰", "House 2", "He clears his *throat* and opens the *money box*. He counts *savings* and *shop profit*, asks if the *money he lent* will return, takes his *medicine* and *eats* with the *little ones*."),
      scene("✉️", "House 3", "He slings a bag on his *shoulder*, gathers *courage* and walks a *short way* to his *younger brother*. A *neighbour* stops him with a *rumour* and hands him a *letter*."),
      scene("🏠", "House 4", "He reaches the old *family house*, where his *father* sits. They talk of the *land*, the *well*, the *crops*, the *car* and a key that has *gone missing*."),
      scene("🪁", "House 5", "His *child* runs in waving an *exam result*. The TV shows *exit polls*, a *lottery ticket* flutters, *rain* clouds gather, and Ravi remembers a secret old *romance*."),
      scene("🤒", "House 6", "His *stomach* cramps. The doctor names a *disease*. A *court notice* arrives from an *enemy*, the *servant* has run away, and his *father's brother* offers a *loan*."),
      scene("💍", "House 7", "His *wife* comes home angry: a *thief* has taken her bangles. They *quarrel*, then watch a *cricket match* together and discuss his *business partner*."),
      scene("🔒", "House 8", "At night he opens a locked trunk: *debts*, his wife's *hidden money*, an *inheritance* paper, a *bribe*, a *spy*'s note and an old book of *Ramal*."),
      scene("🛕", "House 9", "*Luck* turns. He takes a *long road* to a *temple* in another state, sees his chosen *deity* in a *dream*, and decides to *study further* and write a *book*."),
      scene("💼", "House 10", "Back at *work*, his *mother*'s blessing in his ear, he meets the *boss*. There is a *government order*, a *transfer*, a *promotion* and even talk of *politics*."),
      scene("🎁", "House 11", "*Profit* arrives. His *elder sister*, his *friends* and his *son-in-law* celebrate. He asks whose *advice* to follow and whether his *wish* will come true."),
      scene("✈️", "House 12", "He *spends* it all on a plane ticket *abroad*. On the way he passes the *hospital*, the *jail* and a herd of *buffaloes*, and at last asks for *liberation*."),
    ],
  },
  {
    title: "Story 2: The palace with twelve rooms",
    how: "Walk through the rooms in order and see one object in each.",
    scenes: [
      scene("🪞", "Room 1, the hall of mirrors", "Only you are here: *face*, *health*, *honour*."),
      scene("💰", "Room 2, the kitchen and safe", "*Savings* in the safe, *food* and *medicine* on the shelf, *family* at the table."),
      scene("✉️", "Room 3, the post room", "*Letters* fly about, your *younger brother* sorts them, *neighbours* gossip at the window."),
      scene("🏠", "Room 4, father's room", "Deeds of *land*, a model *car*, a *pot of treasure* under the floor."),
      scene("🪁", "Room 5, the nursery", "*Children's* toys, *school books*, *love notes* under the pillow, *dice* on the carpet."),
      scene("🤒", "Room 6, the sick room", "A *patient*, a *court* file, an *enemy*'s doll with pins, a *runaway goat* at the door."),
      scene("💍", "Room 7, the wedding hall", "A *bride or groom*, a *business partner*'s contract, a *sports trophy* and an open window where a *thief* got in."),
      scene("🔒", "Room 8, the cellar", "Dark and locked: a *coffin*, *debts*, the *spouse's money* and a *spy* behind the barrel."),
      scene("🛕", "Room 9, the prayer room", "A lamp, *scriptures*, a *pilgrim*'s staff and your half written *book*."),
      scene("💼", "Room 10, the office", "Your *mother* sits in the *boss*'s chair signing *government orders*."),
      scene("🎁", "Room 11, the party room", "*Friends*, *elder siblings*, bags of *profit* and a *wish* lamp."),
      scene("✈️", "Room 12, the exit", "*Bills* on the floor, a suitcase for *abroad*, a *hospital* bed, *prison* bars and a *cow* in the yard."),
    ],
  },
  {
    title: "Story 3: Number pictures (to jump straight to any house)",
    how: "Each number sounds like an object. Picture the object doing something silly.",
    scenes: [
      scene("☀️", "1 = sun", "The sun shines on my *face*."),
      scene("👞", "2 = shoe", "A shoe stuffed with *money*."),
      scene("🌳", "3 = tree", "My *younger brother* climbs a tree to deliver a *letter*."),
      scene("🚪", "4 = door", "*Father* opens the door of our *house*."),
      scene("🐝", "5 = hive", "My *child* *studies* beside a hive while *lovers* get stung."),
      scene("🤧", "6 = sick", "*Sick* in bed with an *enemy* serving a *court* notice."),
      scene("😇", "7 = heaven", "*Marriages* are made in heaven."),
      scene("⛩️", "8 = gate", "A dark gate hides *death* and *secret money*."),
      scene("🌟", "9 = shine", "My *fortune* shines on a *pilgrimage*."),
      scene("🐔", "10 = hen", "*Mother* hen goes to the *office*."),
      scene("🏏", "11 = a cricket eleven", "A team of *friends* wins a big *profit*."),
      scene("🕛", "12 = clock at midnight", "Time is up: *money gone*, off to a *far land*."),
    ],
  },
  {
    title: "Story 4: Four families and their four witnesses",
    how: "Learn each trio as one short tale, then let its witness check it.",
    scenes: [
      scene("🪔", "1, 5, 9 checked by 13", "*I* (1) have a *child* (5) who brings me *luck* (9). The eye (13) watches all three."),
      scene("🪙", "2, 6, 10 checked by 14", "I earn *money* (2), fight *illness and enemies* (6) to keep my *work* (10). The counter (14) checks the books."),
      scene("🤝", "3, 7, 11 checked by 15", "My *effort* (3) wins a *partner* (7) and *gains* (11). The judge (15) weighs it."),
      scene("🌙", "4, 8, 12 checked by 16", "I am born at *home* (4), face *crisis* (8) and finally *let go* (12). The finish flag (16) tells the end."),
    ],
  },
  {
    title: "Story 5: A village wedding (Houses 1 to 12)",
    how: "You are the bride's or groom's parent, arranging the wedding.",
    scenes: [
      scene("🧔", "House 1", "You wake up anxious about your *health* and your *honour* in the village."),
      scene("💰", "House 2", "You count your *savings* and order the *food*, while the other family's *answer* is still awaited."),
      scene("✉️", "House 3", "Your *younger brother* takes a *short trip* to hand out invitation *letters* and stop a *rumour*."),
      scene("🏠", "House 4", "The feast is set on your *father's* *land*, near the old *well*."),
      scene("🪁", "House 5", "The *children* dance, and someone whispers of a *secret romance*."),
      scene("🤒", "House 6", "The cook falls *ill*, a *servant* runs off and *uncle* arranges a *loan*."),
      scene("💍", "House 7", "The *couple* marry. A *thief* grabs a necklace and a *quarrel* breaks out."),
      scene("🔒", "House 8", "At night you worry about *debts*, *spies* and a *crisis*."),
      scene("🛕", "House 9", "The couple go on a *pilgrimage* and the *spouse's brothers and sisters* bless them."),
      scene("💼", "House 10", "The *mother* sits proudly while the *boss* sends a *promotion* letter."),
      scene("🎁", "House 11", "The *son-in-law* or *daughter-in-law* arrives, *friends* bring gifts and your *wish* is fulfilled."),
      scene("✈️", "House 12", "The *expenses* are huge, and the couple leave to *settle abroad*."),
    ],
  },
  {
    title: "Story 6: Election day (Houses 1 to 12)",
    how: "You are the candidate.",
    scenes: [
      scene("🧔", "House 1", "*I* stand for election: is this a *new start* that brings *success*?"),
      scene("💰", "House 2", "I check my *money* and clear my *throat* for the last *speech*."),
      scene("✉️", "House 3", "With *courage* I walk to my *neighbours* and send *messages* to voters."),
      scene("🏠", "House 4", "I vote near my *house* and arrive in my own *vehicle*."),
      scene("📺", "House 5", "The TV shows *exit polls* and I ask if the *news* is true."),
      scene("😠", "House 6", "An *open enemy* files a *court case* and my *stomach* hurts."),
      scene("🏆", "House 7", "The count begins: it is me against my *rival*. Who *wins*?"),
      scene("🕵️", "House 8", "A *spy* reports a *bribe* offered in secret."),
      scene("🌟", "House 9", "*Luck* and *fame* smile on me, and I thank my *deity*."),
      scene("🏛️", "House 10", "I enter *politics* and sign my first *government order*."),
      scene("🎉", "House 11", "My *friends* celebrate the *gain*, and my *wish* is granted."),
      scene("🧾", "House 12", "I total the *expenses*; my loser rival leaves for a *foreign* land."),
    ],
  },
  {
    title: "Story 7: The body tour (head to toe)",
    how: "Touch each part of your body as you say it.",
    scenes: [
      scene("🧠", "House 1", "Touch your *head and face*: this is *me*."),
      scene("🗣️", "House 2", "Touch your *throat*: I *speak*, *eat* and count *money*."),
      scene("💪", "House 3", "Touch your *shoulders and arms*: my *effort* and my *younger brothers*."),
      scene("❤️", "House 4", "Hand on your *heart*: *father* and *home*."),
      scene("🔙", "House 5", "Arch your *back* and tap a foot: my *child* and my *studies*."),
      scene("🍽️", "House 6", "Rub your *stomach*: *disease*, *debt* and *enemies*."),
      scene("🎗️", "House 7", "Hands on your *waist*: my *spouse*."),
      scene("🪑", "House 8", "Sit down on the sore spot (*piles*): *danger* and *hidden things*."),
      scene("👀", "House 9", "Slap your *thighs* and open your *eyes*: a *long journey* to see *luck*."),
      scene("🦵", "House 10", "Bend your *knees*: bow to *mother* and the *boss*."),
      scene("🦴", "House 11", "Grip your *calves and ankles*: they carry home the *profit*."),
      scene("🦶", "House 12", "Look at your *soles*: they walk *far away*, and money walks with them."),
    ],
  },
  {
    title: "Story 8: A rhyme to chant",
    how: "Say it aloud daily; the rhyme carries the order.",
    scenes: [
      scene("🪞", "House 1", "One is *me*, my *face* to see."),
      scene("💰", "House 2", "Two is gold, the *money* I hold."),
      scene("✉️", "House 3", "Three is *brother*, who runs to *another*."),
      scene("🏠", "House 4", "Four is *father*, *house* and farther."),
      scene("🪁", "House 5", "Five is *child*, and *love* gone wild."),
      scene("🤒", "House 6", "Six is *ill*, with *enemy* and bill."),
      scene("💍", "House 7", "Seven is *wife* or husband for life."),
      scene("🔒", "House 8", "Eight is fear, with *death* so near."),
      scene("🛕", "House 9", "Nine is *fate*, a *temple* gate."),
      scene("💼", "House 10", "Ten is *mother*, and *work* like no other."),
      scene("🎁", "House 11", "Eleven is *gain*, my *wish* again."),
      scene("✈️", "House 12", "Twelve is *spend*, *far lands* at the end."),
    ],
  },
];
