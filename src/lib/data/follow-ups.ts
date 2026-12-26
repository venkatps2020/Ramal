// Owner ruling 2026-12-26: a standard question that asked two things is split. The first part is the question; the
// second is a follow-up that builds on it, answered from the same four figures with its own house and Agam / Nirgam.
// The follow-up houses are the app's suggestion approved by the owner, not taken from the notes or the book.
import type { AgamNirgam } from "@/lib/types";

export interface FollowUp {
  /** Replaces the two-part wording of the question. */
  first: string;
  type: AgamNirgam;
  follow: string;
  house: number;
  /** Answered by this book rule (key in house-rules) instead of a house and Agam / Nirgam. */
  book?: string;
  followType: AgamNirgam;
  /** Which answer to the first part offers the follow-up. */
  when: "YES" | "NO" | "ALWAYS";
  /** Read the house's own figure, without adding House 1. */
  direct?: boolean;
  /** Follow-ups that do not ask for Yes or No. */
  answer?: "DIRECTION" | "PLANET" | "TIMING";
}

/** Keyed by "house.no" as in the question bank. */
export const FOLLOW_UPS: Record<string, FollowUp> = {
  "1.19": { first: "Will my planned meeting with this friend take place?", type: "AGAM", follow: "If we meet, will the meeting turn out favourably?", house: 11, followType: "AGAM", when: "YES" },
  "1.18": { first: "Will my son or daughter's long journey take place safely?", type: "NIRGAM", follow: "If the journey goes safely, will it achieve its purpose?", house: 11, followType: "AGAM", when: "YES" },
  "1.49": { first: "Will my son or daughter's move to a distant place turn out safe?", type: "NIRGAM", follow: "If the move is safe, will my child prosper in the new place?", house: 11, followType: "AGAM", when: "YES" },
  "3.9": { first: "Is my child attending classes sincerely?", type: "AGAM", follow: "If my child attends sincerely, is the company kept there good?", house: 11, followType: "AGAM", when: "YES" },
  "4.1": { first: "How are my father's health and finances?", type: "AGAM", follow: "With his health and finances as they are, will I receive my father's support?", house: 4, followType: "AGAM", when: "ALWAYS" },
  "4.3": { first: "Will this flat or plot bring my family peace?", type: "AGAM", follow: "If the home brings peace, will the purchase also prove profitable?", house: 11, followType: "AGAM", when: "YES" },
  "4.10": { first: "Is this an auspicious time to buy a new vehicle?", type: "AGAM", follow: "If I buy at this time, will the vehicle remain trouble-free?", house: 8, followType: "AGAM", when: "YES" },
  "4.12": { first: "Will the missing family member return home safely?", type: "AGAM", follow: "If the person will return safely, from which direction?", house: 4, followType: "AGAM", when: "YES", answer: "DIRECTION" },
  "4.21": { first: "Will our house construction finish on time?", type: "AGAM", follow: "If construction finishes on time, will the cost stay within budget?", house: 12, followType: "NIRGAM", when: "YES" },
  "4.41": { first: "Is this farmland or orchard fertile?", type: "AGAM", follow: "If the land is fertile, will buying it prove profitable?", house: 11, followType: "AGAM", when: "YES" },
  "5.2": { first: "How many children are indicated for me?", type: "AGAM", follow: "With the children indicated, will my bond with them remain affectionate?", house: 11, followType: "AGAM", when: "YES" },
  "5.5": { first: "Will I or my child gain admission to higher studies?", type: "AGAM", follow: "If admission is gained, will the studies be completed successfully?", house: 9, followType: "AGAM", when: "YES" },
  "5.20": { first: "Is my father's wealth secure and growing?", type: "AGAM", follow: "If my father's wealth is secure, will it pass smoothly to the next generation?", house: 8, followType: "AGAM", when: "YES" },
  "5.24": { first: "Will I receive a reply to my application or letter?", type: "AGAM", follow: "If I receive a reply, will it benefit me?", house: 11, followType: "AGAM", when: "YES" },
  "6.1": { first: "Will my illness leave my body soon?", type: "NIRGAM", follow: "If the illness leaves, how fast will recovery occur?", house: 6, followType: "AGAM", when: "YES", direct: true, answer: "TIMING" },
  "6.46": { first: "Will we trace the absconding worker?", type: "AGAM", follow: "If the worker is traced, will we recover the cash?", house: 2, followType: "AGAM", when: "YES" },
  "7.10": { first: "Will a partnership with X be profitable?", type: "AGAM", follow: "If the partnership is profitable, will it also be free of betrayal?", house: 12, followType: "NIRGAM", when: "YES" },
  "7.14": { first: "Was the theft committed by a man or a woman?", type: "AGAM", follow: "Is that same thief a household insider or an outsider?", house: 7, followType: "AGAM", when: "ALWAYS", book: "7.11" },
  "7.17": { first: "Is this new contact trustworthy?", type: "AGAM", follow: "If this contact is trustworthy, should I travel to meet them for my stuck work?", house: 3, followType: "AGAM", when: "YES" },
  "7.28": { first: "How is my paternal grandfather's health?", type: "AGAM", follow: "Are my grandfather's blessings, in his present health, with our family?", house: 9, followType: "AGAM", when: "ALWAYS" },
  "8.1": { first: "Will I face a severe crisis soon?", type: "NIRGAM", follow: "If a crisis comes, will I come through it unharmed?", house: 8, followType: "AGAM", when: "YES" },
  "8.26": { first: "Is my spouse's family financially stable?", type: "AGAM", follow: "If my spouse's family can afford it, will they support us in this crisis?", house: 11, followType: "AGAM", when: "YES" },
  "9.1": { first: "How is my luck supporting me now?", type: "AGAM", follow: "For the luck shown, which planet needs pacification?", house: 9, followType: "AGAM", when: "ALWAYS", direct: true, answer: "PLANET" },
  "9.3": { first: "Will my planned pilgrimage happen smoothly?", type: "NIRGAM", follow: "If the pilgrimage takes place, will it bring spiritual merit?", house: 9, followType: "AGAM", when: "YES" },
  "9.10": { first: "Will my eye condition improve?", type: "AGAM", follow: "If the eye can improve, is this date auspicious for the surgery?", house: 8, followType: "AGAM", when: "YES" },
  "9.21": { first: "Will my long journey within the country go safely?", type: "NIRGAM", follow: "If the journey goes safely, will it achieve its purpose?", house: 11, followType: "AGAM", when: "YES" },
  "9.30": { first: "Will I meet a genuine spiritual Guru soon?", type: "AGAM", follow: "If I meet the Guru, will I receive Mantra Diksha?", house: 5, followType: "AGAM", when: "YES" },
  "10.1": { first: "Will I get a new job soon?", type: "AGAM", follow: "If I get the new job, will it offer good pay, stability and growth?", house: 11, followType: "AGAM", when: "YES" },
  "10.4": { first: "Will I receive my due promotion?", type: "AGAM", follow: "If I am promoted, will I receive the additional benefits?", house: 11, followType: "AGAM", when: "YES" },
  "10.21": { first: "Is my current job secure?", type: "AGAM", follow: "If my job is at risk, will I avoid termination or suspension?", house: 11, followType: "AGAM", when: "NO" },
  "10.44": { first: "Will my boss approve my proposal?", type: "AGAM", follow: "If my proposal is approved, will my contribution be recognised?", house: 11, followType: "AGAM", when: "YES" },
  "10.51": { first: "Should I take voluntary retirement now?", type: "NIRGAM", follow: "If I take voluntary retirement, will it work out well?", house: 11, followType: "AGAM", when: "YES" },
  "11.8": { first: "Will urgent help arrive?", type: "AGAM", follow: "If help arrives, will it come from a friend or a relative?", house: 11, followType: "AGAM", when: "YES", book: "11.4" },
  "12.2": { first: "Will my passport and visa be approved?", type: "AGAM", follow: "If the passport and visa are approved, will my foreign travel happen?", house: 12, followType: "NIRGAM", when: "YES" },
  "12.11": { first: "Will this ailment need hospitalisation?", type: "AGAM", follow: "If hospitalisation is needed, when will the patient be discharged?", house: 12, followType: "NIRGAM", when: "YES", answer: "TIMING" },
  "12.22": { first: "Will my child get the student visa?", type: "AGAM", follow: "If the visa is granted, will my child depart smoothly for studies abroad?", house: 12, followType: "NIRGAM", when: "YES" },
  "12.36": { first: "Will our shipment clear customs?", type: "AGAM", follow: "If the shipment clears customs, will it yield a profit?", house: 11, followType: "AGAM", when: "YES" },
};
