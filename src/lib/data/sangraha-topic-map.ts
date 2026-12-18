// OWNER-CONFIRMED 2026-12-18 (not from a source table): which Yes/No setup best matches each of the 31 Sangraha topics.
// Derived by matching topic wording against the notes' section 3.4 scenario table and the Ch 5-9 question banks;
// used only to pre-fill the question picker -- the user can change house, type and method afterwards.
import type { QuestionMethod } from "@/lib/types/notes";

export interface SangrahaTopicSetup {
  topicNo: number;
  /** null = the topic has no Yes/No form (e.g. the silent question); the Prastar answer is read on its own. */
  house: number | null;
  type: "AGAM" | "NIRGAM";
  method: QuestionMethod;
  /** Notes text the choice rests on. */
  basis: string;
}

export const SANGRAHA_TOPIC_SETUP: SangrahaTopicSetup[] = [
  { topicNo: 1, house: null, type: "AGAM", method: "ADD_H1", basis: "Silent question: no house; read the Prastar answer directly." },
  { topicNo: 2, house: 1, type: "AGAM", method: "DIRECT", basis: "H1 present condition of the querent." },
  { topicNo: 3, house: 2, type: "AGAM", method: "ADD_H1", basis: "H2 wealth." },
  { topicNo: 4, house: 3, type: "AGAM", method: "ADD_H1", basis: "H3 brothers / kinsmen." },
  { topicNo: 5, house: 3, type: "AGAM", method: "ADD_H1", basis: "H3 short-distance travel." },
  { topicNo: 6, house: 4, type: "AGAM", method: "ADD_H1", basis: "H4 father (swapped with Vedic)." },
  { topicNo: 7, house: 4, type: "AGAM", method: "ADD_H1", basis: "H4 real estate / property." },
  { topicNo: 8, house: 1, type: "AGAM", method: "DIRECT", basis: "H1 total lifespan (Sthir / Direct H1)." },
  { topicNo: 9, house: 5, type: "AGAM", method: "DIRECT", basis: "H5 children (never +1)." },
  { topicNo: 10, house: 5, type: "AGAM", method: "DIRECT", basis: "H5 love, secret affairs." },
  { topicNo: 11, house: 5, type: "AGAM", method: "DIRECT", basis: "H5 news and rumour." },
  { topicNo: 12, house: 6, type: "NIRGAM", method: "ADD_H1", basis: "H6 disease cure (Nirgam)." },
  { topicNo: 13, house: 5, type: "AGAM", method: "DIRECT", basis: "H5 pregnancy / childbirth. The sex of an unborn child is never stated (notes section 1.1.2)." },
  { topicNo: 14, house: 3, type: "AGAM", method: "ADD_H1", basis: "H3 servants and staff." },
  { topicNo: 15, house: 4, type: "AGAM", method: "ADD_H1", basis: "H4 missing / runaway person." },
  { topicNo: 16, house: 7, type: "AGAM", method: "ADD_H1", basis: "H7 marriage." },
  { topicNo: 17, house: 7, type: "AGAM", method: "ADD_H1", basis: "H7 partnership." },
  { topicNo: 18, house: 4, type: "AGAM", method: "ADD_H1", basis: "H4 missing / runaway person." },
  { topicNo: 19, house: 7, type: "AGAM", method: "ADD_H1", basis: "H7 victory and defeat." },
  { topicNo: 20, house: 7, type: "AGAM", method: "ADD_H1", basis: "H7 theft." },
  { topicNo: 21, house: 6, type: "AGAM", method: "ADD_H1", basis: "H6 loans and debt." },
  { topicNo: 22, house: 3, type: "AGAM", method: "ADD_H1", basis: "H3 dreams." },
  { topicNo: 23, house: 9, type: "AGAM", method: "ADD_H1", basis: "H9 long journeys." },
  { topicNo: 24, house: 10, type: "AGAM", method: "ADD_H1", basis: "H10 occupation." },
  { topicNo: 25, house: 10, type: "AGAM", method: "ADD_H1", basis: "H10 mother (swapped with Vedic)." },
  { topicNo: 26, house: 9, type: "AGAM", method: "ADD_H1", basis: "H9 luck and the New Year." },
  { topicNo: 27, house: 11, type: "AGAM", method: "ADD_H1", basis: "H11 friends." },
  { topicNo: 28, house: 6, type: "AGAM", method: "ADD_H1", basis: "H6 open enemies." },
  { topicNo: 29, house: 12, type: "NIRGAM", method: "ADD_H1", basis: "H12 release from jail (Nirgam)." },
  { topicNo: 30, house: 12, type: "AGAM", method: "ADD_H1", basis: "H12 large livestock." },
  { topicNo: 31, house: 2, type: "AGAM", method: "ADD_H1", basis: "H2 daily trade." },
];

/** Topic whose answer the notes forbid stating: the sex of an unborn child (PCPNDT Act, notes section 1.1.2). */
export const WITHHELD_SANGRAHA_TOPICS = [13] as const;
export const WITHHELD_NOTICE =
  "Not shown. The notes forbid predicting or disclosing the sex of an unborn child (illegal under the PCPNDT Act and karmically severe in the classical tradition).";
