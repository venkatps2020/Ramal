// Houses Summary (Study Edition 2026-12-19). Transcribed from "Houses Summary.docx" (all 12 house sections).
// Classical title, fixed Sthir Kundali Shakal, body part, core significance, significations and question banks.
export interface HouseSummary {
  house: number;
  heading: string;
  classicalName: string;
  fixedShakal: string;
  bodyPart: string;
  core: string;
  significations: string[];
  student: string[];
  classical: string[];
  quick: string[]; // Quick Lookup matrix: key consultation questions (topics)
}
export const HOUSE_SUMMARY: Record<number, HouseSummary> = {
 "1": {
  "house": 1,
  "heading": "Tanu / Lagna Sthan (Lahyan)",
  "classicalName": "Tanu Sthan / Lagna Sthan",
  "fixedShakal": "Lahyan (#1)",
  "bodyPart": "Head",
  "core": "The First House is called 'Tanu'—representing one's own house, the house of the self, and the position of the querent ('I'). In classical Shastra terminology, it is known as Lagna Sthan or Tanu Sthan.",
  "significations": [
   "Physical description and entire body constitution of the person asking the question.",
   "Nature, temperament, and life-force (Prana).",
   "Overall happiness and sorrow, general health, and personal success.",
   "Whether to initiate any new work or undertaking.",
   "Social respect, honor and dishonor in society, and sin and merit (Paap-Punya).",
   "Sale and purchase transactions, and long-distance travel of a child.",
   "Loved ones of a brother or relative, and fine or minute substances."
  ],
  "student": [
   "What is my current life condition, and what is currently going on in my life?",
   "What is my present state of mind?",
   "According to my First House, will I get success?",
   "How is my personal luck period running right now?",
   "What will be the result of the things currently going on?",
   "How will my health remain?",
   "Why are present difficulties arising in my life?",
   "What do people think of me?",
   "What will be the result of my new venture?",
   "Will my confidence and self-respect remain intact?",
   "What should I do for personal improvement?",
   "Are circumstances favorable for me regarding the work currently underway?",
   "Questions related to achieving desired objectives, and: 'What is the correct life path for my life?'"
  ],
  "classical": [
   "Will my life pass in happiness?",
   "Will my health remain good?",
   "How will the final stage of my life (old age) be?",
   "Which is the auspicious planet and auspicious day for me?",
   "Which will be the difficult years of my life?",
   "How many years is my total lifespan (longevity)?",
   "Will my desired work be fulfilled? (Also cross-checked from the Eleventh House.)"
  ]
 ,
  "quick": [
    "Life condition",
    "State of mind",
    "Success",
    "Personal luck",
    "Health",
    "Present difficulties",
    "Public perception",
    "New venture",
    "Confidence",
    "Life path",
    "Longevity",
    "Lucky planet/day",
    "Difficult years",
    "Old age"
 ]},
 "2": {
  "house": 2,
  "heading": "Dhan Sthan (Qabzat-ul-Dakhil)",
  "classicalName": "Dhan Sthan (House of Wealth)",
  "fixedShakal": "Qabzat-ul-Dakhil (#2)",
  "bodyPart": "Throat & Speech",
  "core": "The Second House is governed by Qabzat-ul-Dakhil and is known as Dhan Sthan. Its primary significator is money, accumulated wealth, material prosperity, and speech/communication.",
  "significations": [
   "Money, wealth accumulation, prosperity, and worldly comforts/properties (Laukik Sukh).",
   "Profit in business and whether income will increase.",
   "Whether you will receive the therapeutic benefits of a specific medicine you are taking.",
   "Condition of a secret enemy's brother and information regarding a friend's father.",
   "Mortality indicators: a man comes to know about the death of his wife; a woman comes to know about the death of her husband; also indicates the death of a business partner or enemy.",
   "Whether one will receive their rightful share/inheritance and whether a given loan will come back.",
   "Financial condition of a person who is currently ill, and the well-being/condition of a very small child or infant.",
   "Marriage alliance talks that were underway where an answer has not yet arrived.",
   "Throat-related ailments and speech/communication ability (including speech patterns in autism)."
  ],
  "student": [
   "Will my money come back, and will money given out return?",
   "How is my overall financial condition, and will savings increase?",
   "Will good wealth be received, and will income improve?",
   "Is this investment profitable, and will there be gain in valuable property or assets?",
   "Will inheritance or ancestral property be received?",
   "Why is financial difficulty coming, and what about financial losses?",
   "What is my upbringing/nourishment, and what is the status of my debt?",
   "Is it favorable for me to make a major purchase or not?",
   "Will the family support me financially or not?",
   "How is my communication, and will I get success through communication?",
   "Are my valuables safe where I have placed my money?",
   "What are the opportunities regarding wealth, and will financial prospects strengthen?"
  ],
  "classical": [
   "Will I have monetary gain today? (Essential daily check before share market trading or speculation.)",
   "What will be the outcome of an affectionate relationship/friendship with a particular person?",
   "Should I take up legal practice (Vakalat) or accept a legal brief?",
   "Will a given loan be recovered or not?",
   "If I sell something right away today, what will be its profit or loss?",
   "If a family currently living together separates, what will be the consequence?",
   "If you possess abundant money, in what manner will it be spent during your life?"
  ]
 ,
  "quick": [
    "Daily monetary gain (share market)",
    "Money recovery",
    "Financial condition",
    "Savings",
    "Investment profit",
    "Inheritance",
    "Debt status",
    "Major purchase",
    "Family financial support",
    "Communication success",
    "Lawyer quality",
    "Accepting a legal brief",
    "Joint family division",
    "How money will be spent"
 ]},
 "3": {
  "house": 3,
  "heading": "Sahaj / Parakram Sthan (Qabzat-ul-Kharij)",
  "classicalName": "Sahaj / Parakram Sthan",
  "fixedShakal": "Qabzat-ul-Kharij (#3)",
  "bodyPart": "Shoulders & Arms",
  "core": "The Third House is called Sahaj or Parakram Sthan (House of Courage and Personal Effort). Even if an overall answer looks promising, an unfavorable figure in House 3 indicates that the querent is putting in insufficient personal effort.",
  "significations": [
   "Younger siblings (minor brothers and sisters) and close extended family.",
   "Personal initiative, courage, and effort (Purushartha).",
   "Short journeys and local travel.",
   "Neighbors and immediate surroundings.",
   "Profit or success from writing, authorship, and correspondence.",
   "Information about friends' children and a daughter's friends.",
   "Illness of the king or national leader (e.g., Prime Minister), health of the head of the family, and matters concerning a stepmother.",
   "Replies/outcomes of messengers, letters, emails, and written communications.",
   "Verification of whether ongoing gossip or rumors are true or false.",
   "Early/basic primary education."
  ],
  "student": [
   "How are my younger siblings, and what is the level of effort I am putting into life?",
   "What will happen during a short journey?",
   "How are my neighbors?",
   "What reply will come to my messenger, letter, or email communication?",
   "How is the health of the head of the family?",
   "Are the gossip and rumors circulating right now true or false?",
   "How will early/basic primary education progress?"
  ],
  "classical": [
   "Will there be affectionate relations with brothers and sisters or not?",
   "Is the neighbor (or brother's neighbor) good/cooperative?",
   "Will expanding business or opening a branch in a nearby city be profitable?",
   "Is becoming a writer in my destiny?"
  ]
 ,
  "quick": [
    "Affection with siblings",
    "Neighbor's nature",
    "Opening a branch/business in a nearby city",
    "Becoming a writer",
    "Reply to email/letter",
    "Truth of rumors"
 ]},
 "4": {
  "house": 4,
  "heading": "Pitru / Property Sthan (Jamaat)",
  "classicalName": "Pitru Sthan / House of Property",
  "fixedShakal": "Jamaat (#4)",
  "bodyPart": "Heart (Hriday)",
  "core": "Unlike classical Vedic astrology (where the 10th house represents the father and the 4th represents the mother), in Ramal Shastra the Fourth House is Pitru Sthan (Father) and the Tenth House is Matru Sthan (Mother). Remember: House 4 = Papa; House 3 = Younger Siblings.",
  "significations": [
   "Father, paternal happiness, and support from the father.",
   "Ancestral property, agricultural land, farms, buildings, walls, plots, and residential homes.",
   "Buried or hidden wealth/treasure inside the house or land.",
   "Trees, plants, and agricultural crop yields (whether to plant a crop and its outcome).",
   "Property belonging to a deceased person and fair share during property division.",
   "True nature of well-wishers (identifying who is genuinely supportive vs. pretending).",
   "Presence of underground water in land or a well.",
   "Auspicious timing to purchase a vehicle.",
   "Outcome of post-death rituals such as Shraddha.",
   "Place of death (whether one will pass away inside the home or outside the home)."
  ],
  "student": [
   "What is the status of ancestral property and agricultural land?",
   "What will happen regarding a deceased person's property, and will I get a fair amount in property division?",
   "Are my well-wishers genuine or not?",
   "Is there secret/hidden wealth on the premises?",
   "Should I plant this crop or not, and what will its yield/result be?",
   "Is this the right time to buy a vehicle?",
   "What will be the result of performing Shraddha or post-death rituals?",
   "Where will death occur—inside the house or outside?"
  ],
  "classical": [
   "Is father's happiness and closeness in my destiny?",
   "Is owning property in my destiny?",
   "Will purchasing this specific house/property be profitable?",
   "Is there water inside this land or well?",
   "Has a person who left home and not returned survived (alive or dead), and in which direction are they?",
   "Is the house in which we currently reside good, or should we change residences?",
   "Should I sell my property, and will there be profit?"
  ]
 ,
  "quick": [
    "Father's happiness",
    "Owning property",
    "Profit in buying property",
    "Water in land/well",
    "Missing person alive/dead & direction",
    "Changing current residence",
    "Selling property",
    "Underground treasure"
 ]},
 "5": {
  "house": 5,
  "heading": "Pancham Sthan / Santan & Vidya (Farah)",
  "classicalName": "Pancham Sthan (House of Progeny & Intellect)",
  "fixedShakal": "Farah (#5)",
  "bodyPart": "Back Portion",
  "core": "The Fifth House is one of the most vital houses in Ramal. Crucially, no plus-minus addition with House 1 is performed when evaluating Fifth House questions—the Fifth House is read directly. It governs progeny, education, romance, speculation, and the truthfulness of news and polls.",
  "significations": [
   "Progeny/children, grandchildren, and children's educational attainment.",
   "Basic studies, academic field selection, examination success, and intellectual IQ.",
   "Beloved/lover, romantic relationships, affairs, sexuality, and fun/enjoyment.",
   "Death of the king or death of the head of the family.",
   "Receipt of ancestral wealth and how much of father's wealth is hidden from you.",
   "Election results and whether exit polls are accurate.",
   "Share market speculation, daily trading gains, gambling, races, and lotteries.",
   "Truthfulness/accuracy of news and events (e.g., determining whether an incident was murder or an accident).",
   "Past-life karmas (whether your previous birth and karmas were good or bad).",
   "Weather prediction, specifically whether it will rain or not."
  ],
  "student": [
   "Does she/he love me, or is their affair genuine?",
   "How is my intellectual IQ, and which field of basic studies should I choose?",
   "How much of my father's wealth is hidden from me?",
   "How were my past karmas and previous birth?",
   "Was the incident a murder or an accident?",
   "Will it rain or not?"
  ],
  "classical": [
   "Will I have children, how many total children will I have, and will I get along well with them?",
   "Who is in my destiny—a son or a daughter?",
   "How should I choose my field of education, will I pass the exam, and will I meet highly educated mentors?",
   "Will occult sciences—astrology, Yantra, and Mantra—benefit me?",
   "Is the news I just received true or false?",
   "Will the email or application I sent receive a reply or not?",
   "Does that old lover still love me as much today, and will a love marriage succeed?",
   "Is getting physical with the desired person good for me or not?",
   "Which deities should I worship?",
   "Is there sudden monetary gain, and how much money can be won from shares, betting, races, or lottery?"
  ]
 ,
  "quick": [
    "Having children",
    "Count/gender of children",
    "Choosing study field",
    "Exam success",
    "Occult science benefit",
    "Truth of news",
    "Reply to sent email/application",
    "Old lover's feelings",
    "Love marriage",
    "Deity worship",
    "Lottery/share gains"
 ]},
 "6": {
  "house": 6,
  "heading": "Ripu / Rog Sthan (Uqla)",
  "classicalName": "Ripu Sthan / Rog Sthan",
  "fixedShakal": "Uqla (#6)",
  "bodyPart": "Stomach & Intestines",
  "core": "The Sixth House is called Ripu Sthan (House of Enemies) and Rog Sthan (House of Disease), because illness itself acts as an enemy to the body. It governs adversaries, ailments, debts, employees, black magic, and legal disputes.",
  "significations": [
   "Enemies (both open and hidden) and diseases/ailments.",
   "Runaway servants/employees and runaway cattle or small animals.",
   "Use of poison (Vish Prayog), including whether a brother/relative might use poison.",
   "Father's brother (paternal uncle) and upcoming obstacles/troubles.",
   "Black magic (Jadu-Tona) and occult affliction.",
   "Dvibharya Yoga (two wives or two husbands in destiny), co-wife (Sautan), extramarital affairs (an extra woman or man kept), and diseases of a second spouse.",
   "Consideration of sinful deeds (Paap Karma).",
   "Normal court cases and legal proceedings (note: House 7 gives an even clearer read on final victory/defeat).",
   "Sexual problems, complications during childbirth/delivery, physical injuries, and digital fraud."
  ],
  "student": [
   "What will happen to the disease, and who are my hidden enemies thinking badly of me?",
   "What happened to someone (or a servant/animal) who ran away from home?",
   "Will I win or lose the court case?",
   "Is black magic being practiced against me, or has digital fraud occurred with me?",
   "Will there be any complication during the delivery of a child?",
   "What is the health condition of the second wife or second husband?"
  ],
  "classical": [
   "Will the patient get relief from the disease?",
   "Can I obtain a loan, and will I face difficulties while repaying it?",
   "Should a loan be given to a person who has come asking for money?",
   "What will be the outcome of ongoing court proceedings?",
   "Will a good, reliable servant/maid be found?",
   "Has a conspiracy been hatched against me, and will it be exposed?",
   "If revenge is sought against someone, what will happen (victory or defeat)?"
  ]
 ,
  "quick": [
    "Relief from disease",
    "Getting/repaying a loan",
    "Whether to lend money",
    "Court proceedings",
    "Finding a good servant/maid",
    "Exposing a conspiracy",
    "Outcome of revenge"
 ]},
 "7": {
  "house": 7,
  "heading": "Partner / Kalatra Sthan (Ankis)",
  "classicalName": "Kalatra Sthan (House of Partner)",
  "fixedShakal": "Ankis (#7)",
  "bodyPart": "Urinary Bladder & Sexual Organs",
  "core": "After House 5, the Seventh House is the second most frequently used house in Ramal. It governs marriage, life partners, business partnerships, open disputes, and—most notably—predictions of victory and defeat in wars, elections, competitions, and cricket matches.",
  "significations": [
   "Life partner, spouse (husband/wife), marriage, married life harmony, and second marriage.",
   "Debates, arguments, quarrels, controversies, and outcomes of accepting a challenge.",
   "Traditional assessment of a woman's purity/virginity.",
   "War, victory and defeat—the premier house for predicting cricket matches, sports, games, and elections.",
   "Known love affairs (whereas unknown/secret affairs are seen from Houses 5 and 8).",
   "Results of business partnerships.",
   "Whether astrology is favorable/suitable for you, and communication skills."
  ],
  "student": [
   "Will married life remain good, and will a second marriage go well?",
   "What will be the outcome of debates, arguments, quarrels, or an accepted challenge?",
   "How is a known love affair progressing?",
   "What will be the result of a business partnership?",
   "Who will win the war, election, game, or cricket match?",
   "Is astrology favorable for me?"
  ],
  "classical": [
   "Will my marriage take place, and will my second marriage be successful?",
   "Will marriage be possible with the desired person, or will marriage occur with a foreigner?",
   "Problems are ongoing between husband and wife—will the marriage break apart, and will divorce happen?",
   "If a theft has actually occurred, is the thief male or female, an insider or an outsider, and will the stolen goods be recovered?",
   "Is a particular person trustworthy or not, and what will happen if I meet them?",
   "Upon starting a new work, will success be achieved? (Primarily a 10th House query, also visible here.)",
   "What is the result of the competition, election, or cricket match?",
   "Does that person still hate me today?"
  ]
 ,
  "quick": [
    "Marriage timing",
    "Marriage with desired person or foreigner",
    "Second marriage success",
    "Marital discord/divorce",
    "Theft (thief's gender, insider/outsider, recovery)",
    "Trustworthiness",
    "Meeting someone",
    "Competition/election/cricket winner",
    "Lingering hatred"
 ]},
 "8": {
  "house": 8,
  "heading": "Mrityu / Ayu Sthan (Humra)",
  "classicalName": "Mrityu Sthan / Ayu Sthan",
  "fixedShakal": "Humra (#8)",
  "bodyPart": "Genital & Anal Area",
  "core": "The Eighth House is Mrityu Sthan (House of Death and Longevity). It governs life crises, causes of death, unearned or hidden money, spouse's wealth, espionage, and inner intuition for occult sciences like Ramal and Tantra-Mantra.",
  "significations": [
   "Longevity, death, and the specific cause/reason of death.",
   "Spouse's wealth (Stree-Dhan / how much money the spouse holds) and partner's house.",
   "Hidden/secret wealth, money concealed by a partner, and sudden receipt of someone else's money.",
   "Enemy's property, severe crises, sorrow, danger, and investigation.",
   "Loans, debts, sudden monetary gains, and lottery prospects.",
   "Bribery (Ghoos)—consequences of taking bribes or whether the opposite party accepts bribes.",
   "Secret enemies, espionage/spying against you, and possibility of receiving someone's love.",
   "Inner intuition and mastery/results in occult sciences (Gupt Vidya) such as Ramal and Tantra-Mantra.",
   "Ailments of the genital and anal region, such as piles (hemorrhoids)."
  ],
  "student": [
   "How much wealth (Stree-Dhan) does my spouse have, and has my partner hidden money?",
   "What will be the reason for death, and will property remain in life?",
   "Will I suddenly receive someone else's money, or win a lottery?",
   "Who are my secret enemies, and is espionage happening against me?",
   "What will be the consequence of bribery, or does the other person take bribes?",
   "Will I receive someone's love?",
   "What success/results will I achieve in occult sciences like Ramal and Tantra-Mantra?"
  ],
  "classical": [
   "Will I face major crises in life?",
   "Will I be able to overcome and emerge from crises?",
   "Will ancestral property be received?"
  ]
 ,
  "quick": [
    "Facing and overcoming crises",
    "Receiving ancestral property",
    "Spouse's hidden money",
    "Consequences of bribes",
    "Success in occult sciences",
    "Receiving love"
 ]},
 "9": {
  "house": 9,
  "heading": "Bhagya / Dharma Sthan (Bayaz)",
  "classicalName": "Bhagya Sthan / Dharma Sthan",
  "fixedShakal": "Bayaz (#9)",
  "bodyPart": "Thighs & Eyes",
  "core": "After Houses 5 and 7, the Ninth House (Bhagya Sthan / Dharma Sthan) is the third pillar of Ramal consultation and should always be inspected in a chart. It also serves as a practical shortcut for complex queries about distant relatives.",
  "significations": [
   "Fortune, luck (Bhagya), religious merit (Dharma), and religious service.",
   "Long-distance journeys within the country and pilgrimage (foreign travel and settlement belong to House 12).",
   "Name, fame, and moral/ethical conduct.",
   "Distant relatives (shortcut house when multi-step relationship derivations are unclear).",
   "Adoption of children and Sanyas Yoga (ascetic renunciation).",
   "Spouse's siblings (brother-in-law and sister-in-law / Sala-Sali) and father's debts.",
   "Meaning of dreams and identifying one's Ishta Devata (personal deity).",
   "Ability to write a book, and professional performance as a doctor, lawyer, architect, etc.",
   "Success in Puja, worship, and spiritual Sadhana.",
   "Body parts: Thighs and eyes (eye diseases are diagnosed from House 9)."
  ],
  "student": [
   "How is my luck running, will I make a long journey within the country, and will I gain name and fame?",
   "How are my distant relatives?",
   "What will happen if I adopt a child, and is there Sanyas Yoga in my chart?",
   "What is the condition of my spouse's siblings and my father's debts?",
   "How is that person's moral conduct?",
   "How will my professional performance be as a doctor, lawyer, or architect?",
   "Will I achieve success in Puja and Sadhana?"
  ],
  "classical": [
   "Is there a possibility of acquiring higher/good education in my destiny?",
   "What is the meaning of the dream I saw?",
   "Is the missing person alive or dead?",
   "Should I accept/use a condition or bet?",
   "Will a pilgrimage (Tirtha Yatra) take place?",
   "How is our luck running these days, and which is an auspicious day for important work?",
   "How will today go (checked daily via House 9), and how will the New Year go?"
  ]
 ,
  "quick": [
    "Luck today/this year",
    "Long journeys within the country",
    "Pilgrimage (Tirtha Yatra)",
    "Name/fame",
    "Higher education",
    "Writing a book",
    "Dream meaning",
    "Ishta Devata",
    "Missing person alive",
    "Auspicious day for important work"
 ]},
 "10": {
  "house": 10,
  "heading": "Karma / Rajya / Matru Sthan (Nusrat-ul-Kharij)",
  "classicalName": "Karma Sthan / Rajya Sthan / Matru Sthan",
  "fixedShakal": "Nusrat-ul-Kharij (#10)",
  "bodyPart": "Knees",
  "core": "The Tenth House is Karma Sthan (House of Action, Career, and Status) and also Matru Sthan (House of Mother—the exact reverse of Vedic astrology). It governs employment, business, authority, government dealings, and public reputation.",
  "significations": [
   "Profession, job, business, trade, and career growth.",
   "Mother (Matru Sthan).",
   "King, government, royal command, administrative authority, rights, ownership (mastery), and succession.",
   "Social prestige, honor, respect, qualification, and public reputation.",
   "Political ambitions and outcomes in politics.",
   "Outcome of departmental or government inquiries against you.",
   "Behavior and attitude of one's boss/superior.",
   "Illness of a son.",
   "Body part: Knees (knee pain and joint ailments)."
  ],
  "student": [
   "What is the condition of my mother?",
   "What are my rights, succession prospects, and career growth?",
   "What will be the result of an inquiry running against me in a government job?",
   "How is my boss, and how will they behave toward me?",
   "How is my reputation and honor in society?"
  ],
  "classical": [
   "Will I get a job, and if so, what kind of job will it be?",
   "Will my prestige, honor, and respect remain intact?",
   "There is pending work with the government—will approval/consent be granted?",
   "Will success be achieved in my work?",
   "Should I start an independent business/industry of my own?",
   "Which line of business should I choose?",
   "What will be the success or failure in business and employment, and will a transfer occur?",
   "Should I enter politics (e.g., after reservation/representation) or not?",
   "Someone is giving me advice—should I follow it or not?",
   "How will old age pass?"
  ]
 ,
  "quick": [
    "Getting a job & job type",
    "Prestige/honor",
    "Government approval",
    "Work success",
    "Starting independent business",
    "Choosing a business",
    "Transfer",
    "Entering politics",
    "Following advice",
    "Old age"
 ]},
 "11": {
  "house": 11,
  "heading": "Labha / Ichha Purti Sthan (Nusrat-ul-Dakhil)",
  "classicalName": "Labha Sthan / Ichha Purti Sthan",
  "fixedShakal": "Nusrat-ul-Dakhil (#11)",
  "bodyPart": "Calves (Pindli)",
  "core": "The Eleventh House is the ultimate universal shortcut in Ramal: even if you do not know which specific house governs a complex query, evaluating House 11 reveals whether the client's desire of the mind (Ichha Purti) will be fulfilled.",
  "significations": [
   "Gains, profits, financial inflow, and verification of true income level (checking if someone is exaggerating or lying about their earnings).",
   "Fulfillment of any desire of the mind (Ichha Purti).",
   "Friends, love from friends, and whether friends will remain supportive.",
   "Elder siblings (whereas younger siblings belong to House 3).",
   "Daughter-in-law, son-in-law, and stepchildren.",
   "Death of the father, wealth of the mother, wealth of the head of the family, and the king's treasury.",
   "Whose advice/suggestion to follow, and social activities."
  ],
  "student": [
   "Will I find good, supportive friends, and will friendly relations last?",
   "Matters concerning daughter-in-law, son-in-law, elder siblings, and stepchildren.",
   "Whose suggestion should I listen to?",
   "What is the real level of income—is the person telling the truth or bragging?",
   "How much money does my father (head of the family) have?"
  ],
  "classical": [
   "Will the desire of my mind be fulfilled?",
   "Will progress and gains occur?",
   "Which color is lucky for me?",
   "I am in need of help—will anyone come forward to help me?"
  ]
 ,
  "quick": [
    "Fulfillment of mind's desire",
    "Progress",
    "Lucky color",
    "Receiving needed help",
    "Genuine friends",
    "Verifying someone's claimed income"
 ]},
 "12": {
  "house": 12,
  "heading": "Vyaya / Moksha / Bandhan Sthan (Uqbat-ul-Kharij)",
  "classicalName": "Vyaya Sthan / Moksha Sthan / Bandhan Sthan",
  "fixedShakal": "Uqbat-ul-Kharij (#12)",
  "bodyPart": "Feet & Soles",
  "core": "The Twelfth House (Dwadash House) is a critical, sensitive house—often termed a Marak/danger house—governing expenditure, hospitalization, imprisonment, foreign settlement, chronic ailments, and ultimate spiritual liberation (Moksha).",
  "significations": [
   "All expenditures, financial outflows, and freedom from debt.",
   "Hospitalization, recurrence of old/chronic diseases, and illness during long journeys.",
   "Foreign travel, change of country, and permanent foreign settlement.",
   "Imprisonment/jail and release of a prisoner.",
   "Spiritual progress and attainment of Moksha (liberation).",
   "Large animals such as cows and buffaloes.",
   "Overcoming bad habits, vices, and addictions (such as alcohol or prostitution).",
   "Suicide indicators and widowhood.",
   "Losses caused by hidden enemies, and ghost/spirit affliction (Bhoot Badha) at a place."
  ],
  "student": [
   "What are my expenses, and will I become free from debt?",
   "Matters regarding cows, buffaloes, and large animals.",
   "Will a person overcome bad addictions or vices?",
   "Will change of country or foreign settlement happen?",
   "Will Moksha be attained, and are there indicators of widowhood or suicide?",
   "Will hidden enemies cause any loss, and is there ghost/spirit affliction at this location?",
   "Will an old/chronic disease recur?"
  ],
  "classical": [
   "Will the prisoner be able to get released from jail?",
   "Will foreign travel take place?",
   "Will freedom from addiction be achieved?",
   "Will there be progress in spirituality?",
   "Will illness trouble me during a long journey?"
  ]
 ,
  "quick": [
    "Prisoner's release",
    "Foreign travel/settlement",
    "Freedom from debt and addictions",
    "Spiritual progress",
    "Illness during long journey",
    "Spirit affliction"
 ]}
};

/** Houses 13-16 (Houses Summary, "Supporting Witness Houses"). */
export const SUPPORTING_WITNESS_SUMMARY =
  "House 13 (9 + 10) and House 14 (11 + 12) act as witnesses; House 15 (13 + 14) acts as Mizan (the Judge); and House 16 (15 + 1) acts as Aquibat (the Final Outcome).";
