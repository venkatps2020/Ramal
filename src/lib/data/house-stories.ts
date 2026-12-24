// Memory stories and card pictures for the cheat sheet. Study aids written for recall, not book text. Each scene
// uses only that house's topics from cheat-sheet-recall.ts. *Words* between asterisks are underlined on screen.

import { HOUSE_RECALL } from "./cheat-sheet-recall";

export interface CardStory {
  picture: string;
  line: string;
  /** The house's ruling planet, shown beside the house name and never inside the tale. */
  planet: string;
  /** What the house is, shown above the tale. */
  about: string;
  /** The longer scene shown on the card: every topic of the house in one picture. */
  tale: string;
  /** Second paragraph, "And also": further items from the house's Grouped Significations (houses 1-12). */
  more?: string;
}

/** One picture, one sentence and one longer tale per house, in house order 1-16. */
export const CARD_STORIES: CardStory[] = [
  { picture: "🪞", line: "I look in the mirror and ask: how are my *head*, my *health* and my *honour*?",
    about: "House 1 is Tanu or Lagna Sthan. It is about myself: physical description and body, nature, happiness and sorrow, health, lifespan, success, honour and starting something new.",
    planet: "Guru (Jupiter)",
    tale: "Ramesh Sharma is a short, stout man of fifty-eight, mild by *nature* and usually *happy*. Today, at 4 a.m., he wakes in *sorrow*, with a pounding *head*. The *face* in the bathroom mirror looks ten years older, and his *brain* keeps replaying one sentence he heard yesterday: \"Ramesh is finished.\" By sunrise he is at Pandit Joshi's door. \"Tell me about *me*,\" he says, before he has even sat down. \"My *health*, my *state of mind*, my *luck*. And tell me honestly, Panditji: *how long will I live*?\" The old man does not smile. Slowly, he casts the figures.",
    more: "\"Something has shaken your *honour*,\" says Panditji, and Ramesh goes pale. A *government case* over an old signature has been reopened. His whole *caste* and *community* are talking: some still offer *respect*, others enjoy the *disrespect*. An *influential friend* has promised *help*; his *brother's friends* have suddenly stopped calling. He has even thought of *leaving home*. Since the scooter *accident* in March, every week has brought some *loss from enemies*. Yet he longs for a *new start*, a fresh line of *buying and selling*. \"Are these my *sins* or my *virtues* coming back?\" he whispers. \"Will I see *success*?\" He pours it all out. \"*What do people think of me*? Where have my *confidence* and *self-respect* gone? Why these *present difficulties*, and what should I change for my own *improvement*? Which is my *lucky planet and day*? Which will be my *difficult years*, and how will my *old age* be? Is my child's *long trip* safe? Show me the right *path for my life*.\" Panditji turns over one last figure, studies it, and raises an eyebrow." },
  { picture: "💰", line: "I open my *money* box, then *eat* and *talk* with my *family*.",
    about: "House 2 is Dhan Sthan, the house of wealth. It is about money I hold and keep: savings, income and profit, getting back what I lent, inheritance, family, food and speech.",
    planet: "Surya (Sun)",
    tale: "Ramesh opens the old steel cupboard, counts twice and, for once, smiles. His *savings* are all there, and this year's *business profit* goes on top of them. \"*Wealth* is not what comes in,\" he likes to say, \"it is what stays.\" The friend who took a *loan* two years ago is at the door with every rupee: it has *come back*. At dinner the whole *family* sits down to *food*. Ramesh's *thyroid* and sore *throat* have been treated, the *medicine* is working, and his *speech* is clear again. A *small child* drops a coin into the clay money box and guards it fiercely.",
    more: "Then someone shouts that the gold bangles are missing. *Lost or stolen*? Neither: they turn up, safe, inside the rice tin. A *friend's father and mother* arrive to say yes to the pending *marriage talks*. A cousin brings news of the *property share* and the *inheritance*, and Ramesh's *lawyer*, who has stayed *loyal*, makes sure the full share is written in his name. He trims the month's *spending*, locks the papers beside the bangles and refuses to join the neighbours in *comparing* whose *wealth* is greater. Relatives ask his advice all evening. Is today good for *monetary gain*? Is this *investment* sound, and should he make that *big purchase*? Will his *family support* him with cash? Are the *valuables* safe where they are? If he *sells* something today, will he gain? If the joint family *separates*, what follows, and how will all that money be *spent*? His own *debt* is nearly cleared. One man wants to know whether to *accept a legal brief*, another how a *friendship* will turn out. News arrives of a *death* in a partner's family, a *sick man's money* needs looking after, and someone whispers about a *secret enemy's brother*. Ramesh answers each in a clear voice, proud that his *communication* works again. He is turning the key twice when the phone rings." },
  { picture: "✉️", line: "I *shoulder* my bag and *walk* to my *younger brother* with a *letter*.",
    about: "House 3 is Sahaj or Parakram Sthan, the house of courage. It is about my own effort, younger brothers and sisters, neighbours, short journeys, writing, messages and rumours.",
    planet: "Ketu",
    tale: "\"Sitting and worrying will fix nothing,\" says Ramesh. He swings the bag onto his *shoulder*, rolls his sleeves up his *arms* and, with a burst of *courage*, catches the 6 a.m. bus on a *short journey* to his *younger brother* Vikas. All the way he is *writing*: an *email* he deletes three times, then a *letter* he is afraid to post. A *message* buzzes. A *neighbour* has started a *rumour* that the two brothers have stopped speaking. Is there any *truth* in it? They have not spoken for two years.",
    more: "Vikas opens the door, stares, and then hugs him so hard the bag falls. Inside it is all noise: their *stepmother* and *stepbrother* are visiting, a *friend's children* are reciting *school* lessons, and the *staff* are arguing about an order. One boy is terrified of tomorrow's *exam* because he failed it in a *dream*. Over the wall, masons are laying bricks for the new *temple*. Their *daughter's friends* have dropped in too. The radio says the *Prime Minister* is ill. Vikas talks of opening a *branch in the nearby city*, and jokes that with *writing* like that, his brother should become a *writer*. Even the nosy *neighbour* turns out to be *helpful*. Vikas reads the letter without a word, then says, \"Brother, you came. That was the hard part.\" His phone rings. The *head of the family* has taken a turn: how is his *health*? They both reach for their shoes." },
  { picture: "🏠", line: "*Father* sits in our *house*; the *land*, the *car* and a *buried pot* are his corner.",
    about: "House 4 is Pitru Sthan, the house of the father and property. It is about father, house, land, vehicles, buried treasure, water, crops and the place where life ends.",
    planet: "Budh (Mercury)",
    tale: "*Father* Mohanlal is sitting on the verandah of the old *house*, a tin box of *property* papers pressed to his *chest*. His *heart* skips, his *lungs* whistle and his *liver* has given up on fried food, but his voice still fills the *land*. \"You came for the papers,\" he says. \"Everyone comes for the papers.\" Ramesh sits beside him under the neem *tree* and says nothing. After a long while the old man begins to talk: about the *crops*, the *water* sinking in the well, and the *car* that has not started since monsoon.",
    more: "Then he lowers his voice. \"There is a *buried pot* under the kitchen floor. The key to the box is *missing*.\" *Well-wishers* say dig; *ill-wishers* say sell and *change residence*. A man from the city wants to test the *soil* for a *mine*. The elder brother who walked out long ago is still a *missing person*. Mohanlal grips his stick. \"I am in my *old age*. *End* this *dispute* while I can see it. Do my *last rites* properly, and let this house be the *place of my death*.\" \"Your uncle left *property* behind,\" Mohanlal adds. \"*Divide* it *fairly*. Do not *sell* this land in a hurry, and *buy* more only if it pays. To *own a home* is a blessing.\" It is the closest he has come to saying he is *happy* his son is here. That night they dig. The spade strikes something hollow." },
  { picture: "🪁", line: "My *child* flies a kite after the *exam*, while two *lovers* whisper behind the school.",
    about: "House 5 is Pancham or Santan Sthan, the house of children and intellect. It is about children, education, romance, speculation, results, the truth of news, rain and past karma.",
    planet: "Shukra (Venus)",
    tale: "The house is bursting. Arjun and Priya, Ramesh's two *children*, have brought the *grandchildren*, and there is a *feast*, a *party* and a television shouting *exit polls*. Ramesh stretches his aching *back*, puts up his *feet* and takes out his old harmonium, the only *hobby* he has left. Then Priya drops her news: there is a young man. It is not a passing *romance*. Arjun, who has guarded this *love affair* for a year, pretends to be very busy with the *cricket score*.",
    more: "\"And his *education*?\" asks Ramesh. \"He builds *software*, Papa. He cleared every *exam*.\" Ramesh asks for the boy's *date of birth*. Outside the clouds gather: will it *rain*? The *election result* flips twice. Is that *news* even *true*? A neighbour arrives waving a *lottery* ticket, begging for a tip on *shares* and swearing off *gambling* for the fifth time. Sunita lights a lamp to the *family deity*, murmurs about *past-life karma* and ties an *occult* thread on everyone. Sunita wants to know *how many grandchildren* there will be, and whether the next is a *boy or a girl*. Anu cannot decide her *field of study*, though everyone praises her *intellect*. Priya is waiting for a *reply* to her job *application*. A serial on another channel asks whether it was *murder or an accident*, and a flash says the *head of state* has died. An old *lover* of the neighbour's sends greetings; Priya insists hers will be a *love marriage*. Even Ramesh admits there is *fun* in the house, and wonders how much of the old family *wealth was hidden* from him. Then Priya's phone rings, and the young man says, \"Sir, I am at the gate.\"" },
  { picture: "🤒", line: "I fall *sick*, an *enemy* takes me to *court*, and *uncle* *lends* me money.",
    about: "House 6 is Ripu or Rog Sthan, the house of enemies and disease. It is about illness, enemies, court cases, loans, servants, animals, black magic and the father's brother.",
    planet: "Shani (Saturn)",
    tale: "By midnight Ramesh is doubled over. His *stomach* is on fire and his *intestines* are tied in knots. \"A serious *disease*,\" says the doctor, \"but you will *recover* if you rest.\" Rest? At nine a *court* summons arrives from an *open enemy*. By ten he learns who has been feeding that man information: a *hidden enemy* who smiles at him every morning. At eleven the *servant* Raju has *run away*, the goat has followed him and the *dog* and *cat* are fighting over the empty kitchen.",
    more: "Uncle Harish, his *father's brother*, arrives with sweets and a very generous *loan* offer. Ramesh is tempted, until his phone shows a bank message: *fraud*. Somebody whispers of *black magic*; somebody else of *poison* in the sweets. A labourer limps in with an *injury* from *hard labour*. A clerk asks to *borrow money* for his wife's difficult *childbirth*, then quietly mentions a *second wife* who also needs it. A woman comes about the maid's job: will she prove a *good servant*? Raju's cousin hints at a *conspiracy*; will it be *exposed*? Ramesh mutters about *revenge*, and about what *new troubles* are coming. The gossips move on to a *co-wife*, an *affair* and other people's *sins*. Should Ramesh *lend* or refuse? He studies the sweets, then the uncle. \"Harish chacha,\" he says sweetly, \"you eat the first one.\"" },
  { picture: "💍", line: "My *spouse* stands across from me like a rival captain in a *match*.",
    about: "House 7 is Kalatra Sthan, the house of the partner and the other person. It is about spouse, marriage, business partner, quarrels, theft, contests and who wins.",
    planet: "Shani (Saturn)",
    tale: "Sunita stands with her hands on her *waist*, and Ramesh knows that stance. The *quarrel* that follows is heard by the whole lane. \"Gupta ji's wife asked for a *divorce* for less than this!\" she says. \"And Gupta ji found a *second marriage* very quickly,\" says Ramesh, which does not help. She is still not speaking to him when Deepak, the *business partner*, runs in, white as chalk. The strongroom is open. There has been a *theft*, and the watchman has vanished.",
    more: "Was the *thief* an insider? Has the watchman been *kidnapped*? Deepak wants Ramesh to *meet* a man who can get the goods back: can this *contact* be *trusted*? Sunita forgets the fight and becomes chief detective, *debating* every clue. It is *election* day in the traders' association and a *cricket match* is blaring. A rival throws an open *challenge*; a *fight* nearly breaks out. The whole lane already *knows* who the rival is in *love* with. It is as noisy as a *war*. Priya wonders aloud about marrying the *person of her choice*, or even a *foreigner*. Was the thief a *man or a woman*, and will the *goods be recovered*? Does the old rival *still hate* him? Will the *new venture* with Deepak *succeed*? Sunita says his only weakness is the way he *talks*. \"Ask your *astrologer*,\" says Sunita, \"and first *check* that he knows his work. Then tell me *who wins*.\" She does not mention Ramesh's *bladder*, which has chosen this exact moment." },
  { picture: "🔒", line: "A locked trunk holds a *death* paper, *hidden money* and a *spy's* note.",
    about: "House 8 is Mrityu or Ayu Sthan, the house of lifespan and hidden things. It is about death, crisis, the spouse's money, sudden money, debts, bribes, spies and occult knowledge.",
    planet: "Mangal (Mars)",
    tale: "It begins as *piles* and becomes something far worse. Pain shoots through his *back* and around the *genitals* and *anal area*, and the surgeon stops joking. This is a *severe crisis*. Toward 3 a.m. Sunita hears him ask, \"Is this *death*? What is the *cause*?\" She holds his hand until it passes. In the morning she unties an old cloth bundle: her own *savings*, the *spouse's money* he never knew about. It pays for everything, and he cannot meet her eyes.",
    more: "Trouble smells weakness. *Debts* come knocking. A *tax* notice arrives. An *investigator* begins asking questions, and a smiling man offers a *bribe* to make him go away. A grey scooter waits across the lane each night: a *spy*, sent by some *secret enemy*. Sunk in *misery*, fearing *poverty*, Ramesh gives in to *laziness* and lies reading about *Ramal* and *Tantra*. He lies counting what frightens him: how long is his *lifespan*, what *sorrow* and *danger* remain, will the *property* stay with him, is there money hidden at his *partner's house*, and what becomes of an *enemy's property*? A neighbour offers a *lottery* ticket; a stranger's *money* lands in his account by mistake. His *intuition* tells him to return it. Then two surprises: an unsigned note of *secret love*, fifty years old, in an aunt's trunk, and under it her will. An *inheritance*. *Sudden money*. The grey scooter starts its engine." },
  { picture: "🛕", line: "I ride a *long road* to the *temple*, carrying a *book* and a *dream*.",
    about: "House 9 is Bhagya or Dharma Sthan, the house of luck and religion. It is about fortune, pilgrimage, long journeys, higher education, dreams, name and fame, and distant relatives.",
    planet: "Chandra (Moon)",
    tale: "Ramesh is on the night train, *thighs* aching, *eyes* wide open. It is a *long journey* across the country, a *pilgrimage* to Puri, and he did not plan it. A *dream* did: his *Ishta Devata* stood at the temple steps and said, \"You have asked enough questions. Come.\" For the first time in a year he feels his *luck* and *fortune* turning, and he thanks his *religion* for it. In a school notebook he starts *writing a book*, and on page one he confesses something: he never finished his *higher education*.",
    more: "The compartment becomes a village. *Distant relatives* appear at every station. Sunita's *brother and sister* board with far too much luggage, the *grandchildren* video-call, and a young couple ask shyly about *adoption*. A retired professor reads two pages and says this book could bring him *name and fame*. Then the old wounds: his *father's debt*, still unpaid, and a colleague's *backstabbing*. A fellow passenger asks if a *missing person* is *alive*. A doctor, a *lawyer* and an *architect* want to know how their *practice* will go, and a student offers a *bet*, which Ramesh declines. He notes an *auspicious day*, asks how *today* will go, judges a man's *moral conduct* a little too quickly and settles down to his *puja and sadhana*. At the temple he hears the *New Year forecast*, books an *eye operation* and, watching the monks, seriously considers *renouncing the world*. He lasts until the smell of hot jalebis reaches him." },
  { picture: "💼", line: "*Mother* packs my lunch as I go to meet the *boss* for *promotion*.",
    about: "House 10 is Karma, Rajya or Matru Sthan, the house of work and mother. It is about job, business, mother, boss, government, promotion, politics and prestige.",
    planet: "Surya (Sun)",
    tale: "*Mother* Kamla ties a red thread on his wrist. \"Whatever they say today, stand straight.\" His *knees* are not so sure as he climbs the *office* stairs. The *boss*, Mrs Verma, has the file open: the *inquiry* against him, the thing that has stolen his sleep. She reads the last page in silence, takes off her glasses and pushes a sealed *government order* across the table. His hands shake so badly that he cannot open it.",
    more: "Cleared. And not only cleared: a *promotion*, with a *transfer* to Delhi. By *succession* her chair will be his within the year. The same afternoon brings *two job offers* from private firms, an invitation to enter *politics* and a call from his old *guru* telling him to refuse it. A *national leader* is due in town, his *prestige* has never been higher and the *weather* has turned to hail. The stalled work awaiting *government approval* is passed, and his *rights* are restored. He wonders about *starting his own business*, whether to follow his guru's *advice*, and how his *old age* will pass. A colleague asks after a *great-grandson* who is *unwell*. Then the phone: his *child* is *ill*. The *career* can wait. He is already running down the stairs, knees and all, with Mother's thread still on his wrist." },
  { picture: "🎁", line: "My *elder sister* and *friends* share my *profit*, and my *wish* comes true.",
    about: "House 11 is Labha or Ichha Purti Sthan, the house of gains and wishes. It is about profit, fulfilled wishes, friends, elder brothers and sisters, daughter-in-law, son-in-law and advice.",
    planet: "Guru (Jupiter)",
    tale: "The arrears arrive on a Friday, and by Saturday everyone knows. *Elder sister* Meena is first at the door. Behind her come the *friends*, then the *daughter-in-law*, the *son-in-law* and his *step-children*, who have already chosen their presents. \"Wear yellow, it is your *lucky colour*,\" says Meena. The *profit* is real, the *income* is up, and for one evening Ramesh dances until his *calves* cramp, his *ankles* click and every *bone* files a complaint.",
    more: "Then the *advice* begins. Buy gold. Build a room. Lend it to Imran. *Whose advice* should he follow? Gupta ji boasts that he earns double, so Ramesh quietly *checks that income* and laughs for ten minutes. The *group* from the lane wants a library for poor students; it will take *willpower*. Then his mother unties a cloth: her jewellery, *mother's wealth*. \"For the library,\" she says. Everyone wants to know how much the *head of the family* has put away, and one joker asks about the *government treasury*. A poor neighbour asks, \"Will *anyone help* me?\" Ramesh says yes before anyone else can. That, he decides, is real *progress*. His *wish* of twenty years is coming true. Across the room his father sleeps in the big chair, very still, and Ramesh, suddenly afraid of a *father's death*, waits until he sees him breathe." },
  { picture: "✈️", line: "My wallet *empties* as the *plane* leaves, past the *hospital* and the *jail*.",
    about: "House 12 is Vyaya, Moksha or Bandhan Sthan, the house of loss and release. It is about expenses, foreign travel and settling, hospital, jail, addictions, cattle and liberation.",
    planet: "Rahu",
    tale: "Money has been pouring out all month: *expenses* on one side, *losses* on the other. Now the wheels leave the ground and Ramesh's *feet* lift with them. He is bound for a country that needed a *passport*, a *visa* and most of what was in his wallet, and his *soles* still ache from queuing. In the next seat sits a man going to *settle abroad*, with a new *foreign job* and a *foreign spouse* waiting. \"And you?\" the man asks. Ramesh thinks. \"I am finding out what I can *lose* and still be happy.\"",
    more: "Halfway over the ocean his *old disease returns*, and he lands straight into a *hospital*. Lying awake, he meets the *root cause* at last: the *tobacco* and *drink* he swore he had given up. He gives them up properly. A *widow* in the next room, afraid of *evil spirits*, asks him to sit with her. A nurse's brother is waiting for *release* from *jail*. From the village comes word that the *cow* and *buffalo* are well and the *debts* are cleared. He thinks of those who fell ill on a *long journey*, of *losses* caused by *hidden enemies*, and of the *prisoner* whose family is still waiting. That evening he sits alone by the window in complete *solitude*, and *liberation* does not seem such a large word." },
  { picture: "👁️", line: "The first witness watches *me*, my *child* and my *luck*.",
    about: "House 13 is the first witness. It checks Houses 1, 5 and 9: self, children and luck.",
    planet: "Mangal (Mars)",
    tale: "Panditji lays a fresh figure on the cloth. \"Every story needs a *witness*,\" he says. \"The *first witness* stands behind *you* (House 1), your *children* (House 5) and your *luck* (House 9). If it agrees, it *confirms* what you heard. If not, we look again. But *read it on its own*, and never add it to House 1.\"" },
  { picture: "🪙", line: "The second witness counts my *money*, my *enemies* and my *work*.",
    about: "House 14 is the second witness. It checks Houses 2, 6 and 10: money, enemies and work.",
    planet: "Shukra (Venus)",
    tale: "\"The *second witness* carries a *mirror*,\" says Panditji. \"It reflects your *money* (House 2), your *enemies* (House 6) and your *work* (House 10), and *confirms* what is really there, not what you hoped to see. *Read it on its own*, never added to House 1.\"" },
  { picture: "⚖️", line: "The *judge* holds the scales over *effort*, *partner* and *gains*.",
    about: "House 15 is the third witness, the Judge. It checks Houses 3, 7 and 11: effort, partner and gains, and filters the timing.",
    planet: "Budh (Mercury)",
    tale: "\"The *third witness* holds the *scales*,\" says Panditji. \"In the pans are your *effort* (House 3), your *partner* (House 7) and your *gains* (House 11). This is the *Judge*. It weighs them and *filters the timing*: now, soon or not yet. *Read it on its own*.\"" },
  { picture: "🏁", line: "The *finish* flag: how *home*, *crisis* and *loss* finally end.",
    about: "House 16 is the fourth witness, the final outcome. It checks Houses 4, 8 and 12: home, crisis and loss.",
    planet: "Chandra (Moon)",
    tale: "Ramesh asks the last question in a small voice. \"How does it all end?\" Panditji uncovers the *fourth witness*. \"It *confirms* your *home* (House 4), your *crisis* (House 8) and your *loss* (House 12). It speaks of the *future* and of *peace of mind*. *Read it on its own*, never added to House 1.\" He looks at it for a long time. Then, for the first time all year, Panditji smiles." },
];

export interface Scene {
  picture: string;
  label: string;
  about?: string;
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
    title: "The big tales: one year in Ramesh's life",
    how: "Follow Ramesh Sharma through one year, house by house. Read the first paragraph like a film; once it sticks, read the second.",
    scenes: CARD_STORIES.map((c, i) => scene(c.picture, `House ${i + 1}: ${HOUSE_RECALL[i].hook} (${c.planet})`, c.tale, c.more)).map((sc, i) => ({ ...sc, about: CARD_STORIES[i].about })),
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
