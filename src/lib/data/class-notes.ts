// Points taught in class (Day 10, 25 Dec 2026). NOT from the Final book or the notes: every screen that shows them says
// so, and they never change a book answer. Hand-authored.
import type { ClassicalRule } from "@/lib/data/house-rules";
import type { Figure } from "@/lib/types";

export const CLASS_LABEL = "From class, 25 December 2026 (not from the book)";

/** Questions the class added. Kept apart from CLASSICAL_RULES, which holds the book's 101 only. */
export const CLASS_RULES: ClassicalRule[] = [
  {
    key: "class.2A",
    house: 2,
    no: 1,
    question: "Which business or field will bring me profit?",
    formula: [2],
    parts: [{
      table: {
        1: "Metal, gold, silver and the like, mines, geology, gemology, gas, petroleum, financial fields, insurance, deposits, mortgage, money-lending.",
        2: "Trading or manufacturing of agro-products, yarn, cotton, cloth, fashion items, edible oils, ghee, food industry and the like.",
        3: "Law and order, legal work, counselling, consultancy, legal documentation, tricks, magic, gimmicks, mimicry, acting, entertainment and the like.",
        4: "Medical fields, medicines, livestock, dairy products, birds and animals, veterinary, para-medical fields and similar areas.",
        5: "Entertainment, drama, acting, general store, herbs, spices, general consumable items.",
        6: "Livestock trade, horse-racing, speculation, stock market, money-trading, commission-based trades, mediation, horse-trading and the like.",
        7: "Litigation, informer, spy, secret service, investigation, licensing, penal action, power-play, terror and the like.",
        8: "Teaching, judiciary, acts of propagation, advertisement, preaching, religious teaching, messenger, law fields, automobile fields, areas funded through donation and the like.",
        9: "Religious rituals, ceremonial acts, work in temples, tour management, ticketing, travelling, civil aviation and the like.",
        10: "Administration, working on behalf of states, government jobs, politics, royal areas, controller, ruler, officer, director, orator, spokesman, headman and similar areas.",
        11: "Imparting knowledge, teaching, mentoring, guiding research, inventions, new creations, writing, authorship, playwright and similar fields of intellect.",
        12: "Medical fields, medicines, livestock, dairy products, birds and animals, veterinary, para-medical fields and similar areas.",
        13: "Tailoring, cloth-trading, future assessment, astrology and allied areas, business of outfits, ornaments, cosmetics, remedies or treatment and the like.",
        14: "Agriculture, horticulture, plantation, herbs, vegetables, fruits, dry fruits, flowers, scent, aroma, timber merchant, furniture, upholstery, fibres and the like.",
        15: "Singing, music, lyrics, poetry, educative guidance, training, text-books, writing, generalist and the like.",
        16: "Detective services, dry-fruit trading, dry-cleaning, garment fabrication, dyeing, cartoons, sketches, drafting, architecture, designing, cleaning and the like.",
      },
    }],
    book: [],
    check: "Read House 2 directly. The list is from the two table pages shared in class.",
  },
];

/** Extra search words for a question, keyed like the rules. */
export const CLASS_SEARCH_WORDS: Record<string, string> = {
  "6.4": "bank guarantee guarantor surety",
  "class.2A": "which business field type industry invest profit direction",
};

/** Sectors by planet: picked from the planet descriptions in the notes, for the class's share-market pointer. */
export const PLANET_SECTORS: Partial<Record<Figure["lord"], string>> = {
  Sun: "government-linked companies, gold, copper, wheat",
  Moon: "silver, dairy and milk, food and drink, restaurants, hospitals, tourism, glass",
  Mars: "defence and security, property, construction and engineering, copper",
  Jupiter: "banking, insurance, gold, sugar and foodstuffs",
  Mercury: "trade, communication, media and publishing, computers, education",
  Venus: "entertainment, fashion and clothing, jewellery, vehicles, hotels",
  Saturn: "iron, oil, mining, leather and large industries",
};
