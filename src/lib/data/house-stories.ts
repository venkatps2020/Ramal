// Memory stories and card pictures for the cheat sheet. Study aids written for recall, not book text. Each scene
// uses only that house's topics from cheat-sheet-recall.ts. *Words* between asterisks are underlined on screen.

import { HOUSE_RECALL } from "./cheat-sheet-recall";
import { HOUSE_BASKETS } from "./house-baskets";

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
  /** Labelled follow-on paragraphs. */
  parts?: { label: string; text: string }[];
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

/** A Story 2 scene: the story, the line to remember, then the house's three baskets of questions. */
const consult = (house: number, picture: string, body: string, text: string, remember: string): Scene => ({
  picture,
  label: `House ${house}: ${body}`,
  text,
  parts: [
    { label: "Say to remember", text: remember },
    ...HOUSE_BASKETS[house - 1].map((b, i) => ({
      label: `Basket ${i + 1}, ${b.name.replace(/\?$/, "")}`,
      text: [
        b.students && `Students: ${b.students}`,
        b.classics && `Classics: ${b.classics}`,
        `Look up: ${b.quick.split("; ").map((w) => `*${w}*`).join(" · ")}`,
      ].filter(Boolean).join("\n"),
    })),
  ],
});

export const STORIES: Story[] = [
  {
    title: "The big tales: one year in Ramesh's life",
    how: "Follow Ramesh Sharma through one year, house by house. Read the first paragraph like a film; once it sticks, read the second.",
    scenes: CARD_STORIES.map((c, i) => scene(c.picture, `House ${i + 1}: ${HOUSE_RECALL[i].hook} (${c.planet})`, c.tale, c.more)).map((sc, i) => ({ ...sc, about: CARD_STORIES[i].about })),
  },
  {
    title: "Meera's day, head to feet",
    how: "Follow Meera from sunrise to midnight, touching each body part as you go. See the place, enjoy the story, then say the line to remember. Then open the three baskets: what students ask, what the classics ask, and the look-up words.",
    scenes: [
      consult(1, "🧠", "Head, sunrise at the mirror",
        "Sunrise. Meera sits at her mirror with a throbbing *head*. She looks over her whole *body* and frowns at her own short *temper*. \"Am I *happy* or *sad*?\" she asks the glass. \"Is my *health* holding? Will *success* ever knock? Do people *honour* me or laugh behind my back? Are my deeds *merit* or *sin*?\" Her mind will not sit still: a *new venture* to start, something to *buy or sell*, her child's *long journey*. The mirror only blinks back. All of this needs money.",
        "Mirror on the wall, tell me all about *myself*."),
      consult(2, "🗣️", "Throat, breakfast by the money box",
        "Breakfast. Meera clears her scratchy *throat* and opens the *money box*. Coins clink: *savings*, *shop profit*, the *income* she hopes will grow, the soft *comforts* it can buy. Her *inheritance* paper lies under a *medicine* bottle. A *baby* bangs a spoon, a *sick* guest worries about his bills, a *friend's father* sends word, and a *secret enemy's brother* peeps in. The *marriage talks* have still brought no *answer*, and a messenger brings news of a *death*. Her *voice* cracks. \"Money will not walk in by itself,\" she says.",
        "The *throat* speaks, the *money box* clinks."),
      consult(3, "💪", "Shoulders and arms, morning walk down the lane",
        "Mid-morning. Meera swings her bag over her *shoulder*, puffs up her *courage* and takes the *short road* to her *younger brother*. *Neighbours* lean over their walls, each with a juicier *rumour*. A *messenger* runs up with a *letter*, her phone pings with an *email*. She passes her old *primary school*, waves to her *friends' children* and her *daughter's friends*, and hears that the *king*, the *head of the family* and her *stepmother* are unwell. She tucks her *writing* notebook under her *arm* and heads for her old home.",
        "Strong *arms*, short walks, long *gossip*."),
      consult(4, "❤️", "Heart, late morning in father's courtyard",
        "Late morning. Meera lays her hand on her *heart* as she sees her *father* on the porch of the old *house*. Beyond him stretch the *land*, the *farm*, a small *plot*, the *trees* heavy with fruit and the *crops* waving. The *well water* glitters. A *new vehicle* stands at the gate. Grandmother whispers of *buried treasure* under the floor. They speak softly of a *dead relative's property*, the *Shraddha* rite, the *place of death* and which *well-wishers* only pretend. Then, from behind her, she hears children calling.",
        "Home is where the *heart* and *father* are."),
      consult(5, "🔙", "Back, playtime in the yard",
        "Noon. *Children* and *grandchildren* leap on Meera's *back*, waving *exam results*. \"What shall I *study*? Is my *IQ* good?\" A note from an old *lover* drops from her book. The TV shouts *election results* and *exit polls*, a *lottery ticket* and a *share market* slip flutter like kites, and black *rain* clouds roll in. The *news* reports the *death of a king*. She wonders about *father's hidden wealth* and her *past-life karma*. So much *fun* and noise, then too many sweets.",
        "Kids on my *back*, kites of *luck* in the sky."),
      consult(6, "🤒", "Stomach, afternoon stomach ache",
        "Afternoon. Oh, her *stomach*! The doctor mutters *disease*. Then troubles queue at the door like unpaid bills: a *court notice*, a grinning *enemy*, a *moneylender's loan*, a *servant* who has *run away*, a *goat* racing after him. A bottle marked *poison*, a doll stuck with pins for *black magic*, a *digital fraud* message. Her *uncle* arrives shaking his head, a *co-wife* sulks, a *childbirth* turns difficult, someone nurses an *injury*. \"I need my partner beside me,\" she groans.",
        "Bad *stomach*, bad day: *illness*, *enemy*, *debt*."),
      consult(7, "💍", "Bladder, evening at the wedding ground",
        "Evening. Drums! Meera ties a sash at her waist, just over the *bladder*, and joins a *wedding*. There is her *husband*, someone else's *second marriage*, and a *business partner* clutching a contract. A *quarrel* erupts, a *debate* follows, someone throws a *challenge*. Next field, a *cricket match* roars, an *election* crowd chants and old men retell a *war*. A *thief* slips off with the bangles. A *known love* blushes, an *astrologer* talks smoothly. But her partner is hiding something.",
        "Two sides, one *winner*: partner or *rival*."),
      consult(8, "🔒", "Private parts, piles, dusk in the cellar",
        "Dusk. Down creaking steps into a dark cellar, sitting gingerly because of her *piles*. By one lamp she finds a locked trunk. Inside: *debts*, her partner's *secret money*, the keys of the *partner's house*, *someone else's money*, a *lottery* windfall, an *enemy's property*, a *bribe* and a *spy's* note. There is an old *Ramal* book that stirs her *intuition*, and a secret *love* letter. A cold wind speaks of *danger*, *crisis*, *sorrow*, *investigation*, *lifespan* and the *cause of death*. She scrambles up, praying for luck.",
        "Dark cellar, locked trunk, everything *hidden*."),
      consult(9, "👀", "Thighs and eyes, moonrise on the temple hill",
        "Moonrise. Meera climbs the temple hill on aching *thighs* and opens her *eyes* wide. *Luck* shines like the moon. Bells ring for *pilgrims* who came by *long roads*. She does *Puja* and *Sadhana*, sees her *Ishta Devata* in a *dream*, and meets a saint who took *Sanyas*. *Distant relatives*, her partner's *brothers and sisters* and an *adopted child* share the sacred food. A *doctor*, a *lawyer* and an *architect* ask about their skill; she plans her own *book*, earns a good *name* and thinks of *father's debts*. Tomorrow, work!",
        "*Eyes* on the temple, *luck* on the hill."),
      consult(10, "🦵", "Knees, next morning at the office",
        "Next morning. Meera bends her *knees* to touch her *mother's* feet, then bends them again before the *boss*. The office hums: a *job* file, a *business* ledger, a *trade* deal, a *government order* with a red seal. There is a *promotion*, a *transfer*, a question of *rights* and *succession*, a *political* poster, an *inquiry* officer with thick glasses. Her *reputation* and *qualification* are praised. A call says her *son is ill*. Still, the day ends well, and rewards are coming.",
        "*Knees* bend to *mother* and *boss*."),
      consult(11, "🎁", "Calves, party night",
        "Party night. Meera dances till her *calves* ache. Balloons of *profit* bob on the ceiling and the *wish lamp* finally glows. In stream her *friends*, her *elder sister*, her *son-in-law*, *daughter-in-law* and *stepchildren*. One uncle boasts of his *income*; is it true? Another offers *advice*. In a corner they count *mother's wealth*, the *family head's money* and the *king's treasury*, and remember a *father's death*. The *social* evening ends, and the bill arrives.",
        "*Calves* carry the *gains* home."),
      consult(12, "🦶", "Feet and soles, midnight departure",
        "Midnight. On bare *soles* Meera walks out with her suitcase. *Bills* swirl behind her: will she ever be free of *debt*? She passes a *hospital* where an *old disease* may return, a *jail* where a *prisoner* rattles the bars, sleepy *cows* and *buffaloes*, a shadowy *ghost*, a *hidden enemy* waiting to cause *loss*, a *widow* at her door. She drops her *bad habits* in the river and fears no *illness on the journey*. A plane lifts her *abroad*, and under the stars she asks only for *Moksha*.",
        "*Feet* walk away, and everything is *let go*."),
    ],
  },
];
