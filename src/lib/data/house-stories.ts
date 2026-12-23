// Memory stories and card pictures for the cheat sheet. Study aids written for recall, not book text. Each scene
// uses only that house's topics from cheat-sheet-recall.ts. *Words* between asterisks are underlined on screen.

export interface CardStory {
  picture: string;
  line: string;
  /** The longer scene shown on the card: every topic of the house in one picture. */
  tale: string;
  /** Second paragraph, "And also": further items from the house's Grouped Significations (houses 1-12). */
  more?: string;
}

/** One picture, one sentence and one longer tale per house, in house order 1-16. */
export const CARD_STORIES: CardStory[] = [
  { picture: "🪞", line: "I look in the mirror and ask: how are my *head*, my *health* and my *honour*?",
    tale: "Wise old Guru (Jupiter) wakes to find a mirror as tall as a door, and his own reflection shouting \"It's all about *me*!\" His *head* has swollen like a pumpkin, his *face* is green and his *brain* is buzzing with bees: that is his *state of mind*. A doctor measures his *health* with a ribbon marked *how long he will live*. A crow drops a *lucky* coin and cries \"*Success*! Make a *new start* today!\" Guru puts on a crown of *honour*, and a policeman at once hands him a *government case* for wearing it.",
    more: "At the police station his whole *caste* and *community* have gathered to argue: will they give him *respect* or *disrespect*? His *brother's friends* turn up with snacks, and an *influential friend* promises *help*. Guru decides to *leave home*, sets up a stall and starts *buying and selling* mirrors, but slips in an *accident* while an *enemy* runs off with the stock, a clear *loss*. A scale drops from the sky to weigh his *sins* against his *virtues*." },
  { picture: "💰", line: "I open my *money* box, then *eat* and *talk* with my *family*.",
    tale: "Blazing Surya (the Sun) opens his *money box* and it burps gold coins down his *throat*, so every time he *speaks* a coin falls out. His *savings* roll under the bed and his *shop profit* jumps into the cooking pot. The man who took a *loan* climbs through the window: will the money *come back*? Grandfather's *inheritance* share arrives wrapped in a banana leaf. The whole *family* sits down to *food*, the *small children* swallow *medicine* like sweets, and aunty keeps asking whether the *marriage talks* are finished yet.",
    more: "Now his *friend's father and mother* knock, asking for tea. A cousin draws a chalk line across the floor to claim a *property share*, and Surya squints at his *lawyer*: is the fellow *loyal*? While they argue, a ring goes *missing*: *lost or stolen*? His *thyroid* swells like a frog, and his *spending* gallops out of the door. Two neighbours stand on stools, each shouting that he is *richer*, so Surya *compares* their purses." },
  { picture: "✉️", line: "I *shoulder* my bag and *walk* to my *younger brother* with a *letter*.",
    tale: "Headless Ketu heaves a giant sack of *letters* onto his *shoulder*, flexes his *arms* and roars with *courage*. He sets off on a *short journey* to his *younger brother*, who is perched in a tree *writing* an *email* with a quill. Three *neighbours* pop up like puppets, each shouting a wilder *rumour*: is it *true*? A *messenger* pigeon lands on his nose with a *message*. His *staff* are asleep in a cart, muttering about an *exam* they see in their *dreams*. It takes all his *effort* not to drop the sack.",
    more: "On the way back his *stepmother* and *stepbrother* leap out of a cart and demand a ride. His *friend's children* swing from the sack. A phone rings: the *head of the family* has sneezed, how is their *health*? Ketu passes a *school* where little ones chant tables, and helps lay one crooked brick for the new *temple*." },
  { picture: "🏠", line: "*Father* sits in our *house*; the *land*, the *car* and a *buried pot* are his corner.",
    tale: "Clever chatterbox Budh (Mercury) looks up: *Father* sits on the roof of the *family house*, hugging the *property* papers to his *chest*. His *heart* drums, his *lungs* puff like bellows and his *liver* grumbles. A *car* is parked in the middle of the *land*, a *tree* grows out of its window and *crops* sprout from the seats. Digging for *water*, Budh strikes a *buried treasure* pot. Inside is the key that went *missing* last year. \"Time to *change residence*!\" says Father, \"but I will stay here till my last breath, in the *place of my death*.\"",
    more: "Downstairs a poster shows a *missing person*, the same uncle who is snoring under the bed. Budh scoops up *soil* to see if it is good and tumbles into a *mine*. His *well-wishers* lower a rope while his *ill-wishers* cut it. Grandfather, in *old age*, bangs his stick: \"*End* this *dispute* now!\" Then he asks whether the *last rites* for great grandfather were ever done properly." },
  { picture: "🪁", line: "My *child* flies a kite after the *exam*, while two *lovers* whisper behind the school.",
    tale: "The *child* of stylish Shukra (Venus) cartwheels in on its *back*, *feet* in the air, waving an *exam result* like a flag. Behind the school two *lovers* giggle over a secret *romance*. A *lottery* ticket, a fistful of *shares* and a pair of *gambling* dice rain from the sky, followed by real *rain*. The TV wears a turban and yells *exit polls*: is the *news* *true*? A granny reads the baby's *date of birth* and whispers, \"This one is carrying sweets and debts from a *past life*.\"",
    more: "Then the *grandchildren* tumble in, shouting *cricket scores*. There is a *feast* and a *party*, and Shukra's *hobby*, juggling ladoos, goes badly wrong. His child builds *software* that barks like a dog. In a smoky corner an aunty tries an *occult* trick, it works, and she is so shocked that she bows to the *family deity*." },
  { picture: "🤒", line: "I fall *sick*, an *enemy* takes me to *court*, and *uncle* *lends* me money.",
    tale: "The *stomach* of slow, limping Shani (Saturn) roars like a lion and his *intestines* tie themselves in knots: a *disease*! Will he *recover*? While he groans, an *open enemy* bangs a *court case* on the door and a *hidden enemy* slips *black magic* and *poison* into the soup. The *servant* escapes riding a *runaway goat*. In strolls *father's brother*, offering a *loan* in one hand and a *fraud* paper in the other. Outside, someone limps with an *injury*, and the midwife runs past shouting about *childbirth trouble*.",
    more: "Shani's *dog* and *cat* hide under the bed, and there they find his *second wife* nursing a cold. To pay the doctor he does *hard labour*, carrying bricks on his head until it steams. Just then a friend with sad puppy eyes asks for cash: should Shani *lend money* or bolt the door?" },
  { picture: "💍", line: "My *spouse* stands across from me like a rival captain in a *match*.",
    tale: "Across the table from Shani (Saturn) again sits *the other person*: his *spouse*, holding a cricket bat, *waist* tied with a golden belt. They have a *quarrel* so loud that a *divorce* lawyer and a *second marriage* broker both climb in the window. The *business partner* walks in to play a *cricket match* while the neighbourhood holds an *election* for umpire. A *thief* with a bursting *bladder* runs off with the *sexual* health book from the shelf and the wedding gold. Everyone *knows* about his *love affair*. Shani shouts, \"*Meet* me at the stadium and face my *challenge*!\"",
    more: "At the stadium a masked *kidnapper* bundles the umpire into a sack. An *astrologer* offers to find him, but first Shani checks whether the *astrologer* really *knows* anything. Then comes a *debate*, which turns into a *fight* with pillows. *Who wins*? Only the one Shani can *trust* to count the feathers." },
  { picture: "🔒", line: "A locked trunk holds a *death* paper, *hidden money* and a *spy's* note.",
    tale: "Red, hot-headed Mangal (Mars) creeps into a black cellar and sits on a nail: oh, his *back*, his *genitals*, his *anal area*, the *piles*! A coffin creaks open: *death*, and a skeleton explains its *cause*. This is a *severe crisis*. Bats fly out holding *debt* notes. Under the coffin lies his *spouse's money* and a bag of *sudden money* from an *inheritance*. A *spy* with a *secret enemy's* face slides him a *bribe*, while an old hermit reads *Ramal* and *Tantra* by a single candle.",
    more: "A *tax* collector rises from the coffin and takes half the gold. An *investigator* shines a torch up Mangal's nose and opens an *inquiry*. Now Mangal is in *poverty* and *misery*, so he lies down in pure *laziness* and refuses to get up, until a note of *secret love* slides under the cellar door." },
  { picture: "🛕", line: "I ride a *long road* to the *temple*, carrying a *book* and a *dream*.",
    tale: "A star lands in the lap of cool, silver Chandra (the Moon): his *luck* has arrived! He slaps his *thighs*, his *eyes* sparkle, and he rides an elephant on a *long journey* across the country on *pilgrimage* to a golden temple of *religion*. In a *dream* his *Ishta Devata* hands him a degree for *higher education* and a pen for *writing a book*. Crowds chant his *name and fame*. Waiting at the temple steps are his *spouse's brothers and sisters* and a busload of *distant relatives* nobody can name.",
    more: "At the temple his *grandchildren* ride on the elephant's trunk, and a couple ask him about *adoption*. A priest with one eye patched says today is good for an *eye operation*. Behind Chandra's back a man sharpens a spoon: *backstabbing*! A bill for *father's debt* flutters down. Chandra reads his *New Year forecast*, sighs, shaves his head and thinks of *renouncing* the world, until lunch is served." },
  { picture: "💼", line: "*Mother* packs my lunch as I go to meet the *boss* for *promotion*.",
    tale: "Surya (the Sun) is back, blazing as before, and crawls into the *office* on his *knees*. In the *boss's* chair sits his *mother*, wearing the beard of his old *teacher* and stamping *government orders* with a ladle. \"*Promotion*!\" she cries, and his chair shoots up to the ceiling. \"*Transfer*!\" and it flies out of the window. Down below, *politics* wallahs wave flags about his *career*, a clerk opens an *inquiry* against him, and Surya clutches his *prestige* and his *business* card as he falls.",
    more: "A procession marches in: the *leader of the nation* wants a selfie with mother. Surya holds *two job offers*, one in each hand, and cannot choose. A call says his *child is ill*, so he races off under a cloud that decides the *weather* by throwing buckets. When he returns, mother takes off the beard and hands him the *boss's* chair: that is *succession*." },
  { picture: "🎁", line: "My *elder sister* and *friends* share my *profit*, and my *wish* comes true.",
    tale: "The *elder sister* of big, jolly Guru (Jupiter) rides in on a mountain of *profit*, pouring *income* from a bucket. His *friends* dance so hard their *bones* rattle, their *calves* cramp and their *ankles* click. The *daughter-in-law* and *son-in-law* carry a lamp; Guru rubs it and asks, \"Will my *wish* come true?\" A genie in a shirt of his *lucky colour* pops out. Ten people shout advice: *whose advice* should he follow? Then an auditor arrives to *check the income* everyone claims.",
    more: "The party grows. His *step-children* slide down the *profit* mountain, and *mother's wealth* arrives on a bullock cart. The whole crowd forms a *group* to build a human pyramid, and Guru stands at the bottom gritting his teeth with *willpower*. At midnight a messenger bows with sad news of *father's death*, and Guru quietly lowers the lamp." },
  { picture: "✈️", line: "My wallet *empties* as the *plane* leaves, past the *hospital* and the *jail*.",
    tale: "Smoky, shadowy Rahu's pockets have holes: coins pour out as *expenses* and *losses* until he stands on the bare *soles* of his *feet*. He boards a plane to *settle abroad*, but it lands on a *hospital* roof, where his *old disease* waves from a bed. Next door is a *jail*; a *cow* and a *buffalo* hold the key for his *release*. A *ghost* sits on his suitcase, his *addictions* rattle inside it, and his *debts* finally fly away. A sage digs to the *root cause* and Rahu floats off to *liberation*.",
    more: "Before he floats away, an officer stamps his *passport* and *visa* so hard that the table breaks. He lands a *foreign job* and meets a *foreign spouse* who speaks only in whistles. A *widow* in white waves from the dock. Rahu throws his *tobacco* and *drink* into the sea, shoos the *evil spirit* after them, and sits alone on a rock in perfect *solitude*." },
  { picture: "👁️", line: "The first witness watches *me*, my *child* and my *luck*.",
    tale: "The *first witness* is red Mangal (Mars) as an old watchman with three lanterns. The first shines on *you* (House 1), the second on your *children* (House 5), the third on your *luck* (House 9). He borrows the *head* of 1, the *back and feet* of 5 and the *thighs and eyes* of 9 to look. \"I *confirm* what I see,\" he says, \"but I *stand on my own*. Never add me to House 1!\"" },
  { picture: "🪙", line: "The second witness counts my *money*, my *enemies* and my *work*.",
    tale: "The *second witness* is stylish Shukra (Venus) holding a talking *mirror* on a three-legged stool. One leg is *money* (House 2), one is *enemies* (House 6), one is *work* (House 10). The mirror wears the *throat* of 2, the *stomach* of 6 and the *knees* of 10. \"I reflect them back and *confirm* them,\" says the mirror, \"and you must *read me on my own*, never added to House 1.\"" },
  { picture: "⚖️", line: "The *judge* holds the scales over *effort*, *partner* and *gains*.",
    tale: "The *third witness* is clever Budh (Mercury) as a *Judge* holding enormous *scales* with his *arms*, a belt round his *waist* and bells on his *ankles*. On the pans sit your *effort* (House 3), your *partner* (House 7) and your *gains* (House 11). He bangs his hammer and *filters the timing* through a kitchen sieve: \"Not today, not tomorrow!\" Then he says, \"*Read me on my own*.\"" },
  { picture: "🏁", line: "The *finish* flag: how *home*, *crisis* and *loss* finally end.",
    tale: "The *fourth witness*, cool silver Chandra (the Moon), stands at the finish line waving the last flag. In it are stitched your *home* (House 4), your *crisis* (House 8) and your *loss* (House 12), with a *heart*, a sore *back* and two tired *feet*. You ask, \"How does it all end? What is the *future*?\" The witness hands you a soft pillow of *peace of mind* and says, \"I *confirm* all three, but *read me alone*, not added to House 1.\"" },
];

export interface Scene {
  picture: string;
  label: string;
  text: string;
  more?: string;
}

export interface Story {
  title: string;
  how: string;
  scenes: Scene[];
}

const scene = (picture: string, label: string, text: string, more?: string): Scene => ({ picture, label, text, more });

export const STORIES: Story[] = [
  {
    title: "The big tales: one wild scene for each house",
    how: "Read the first paragraph slowly and see it like a film. Once it sticks, read the second.",
    scenes: CARD_STORIES.map((c, i) => scene(c.picture, `House ${i + 1}`, c.tale, c.more)),
  },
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
