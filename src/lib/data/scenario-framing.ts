// Agam / Nirgam framing for the 102 multi-house scenarios (notes section 3.4 gives none).
// Owner rule 2026-12-18: anything incoming is Agam, anything outgoing is Nirgam -- the notes' own definition (2.2.2:
// Aagam = incoming/arrival, e.g. getting a job, health recovery, divorce decree, bail granted, visa approval, loan
// recovery; Nirgam = outgoing/departure, e.g. prisoner leaving jail, disease leaving, tenant vacating, foreign trip,
// family split). Each entry cites the matching question in the notes' own question bank (Ch 5-9) where there is one.
// Scenarios not listed are Agam (incoming or not directional; diagnostic tables and witness grades ignore the type).
// `other` marks scenarios that cover both directions: the scenario panel also shows the opposite reading.
import type { AgamNirgam } from "@/lib/types";

export interface ScenarioFraming {
  type: AgamNirgam;
  basis: string;
  /** Wording of the opposite reading, for scenarios that cover both directions. */
  other?: string;
}

export const SCENARIO_FRAMING: Record<string, ScenarioFraming> = {
  "Joint family unity vs. household split": { type: "AGAM", basis: "staying united is the question (H2.10: Line = united)", other: "Nirgam: will the household split?" },
  "Short-distance travel, commute & email/letter reply": { type: "NIRGAM", basis: "a journey is outgoing (H3.3: Dot = smooth departure)", other: "Agam: will a letter/email reply arrive?" },
  "Buying/selling vehicle & parked-car/home items": { type: "AGAM", basis: "buying is incoming", other: "Nirgam: selling (H4.34: Dot = sells cleanly)" },
  "Real estate / house / land purchase or sale": { type: "AGAM", basis: "a purchase is incoming", other: "Nirgam: selling (H4.4: Dot = sells cleanly)" },
  "Vastu suitability of home/office & relocation check": { type: "NIRGAM", basis: "relocating is outgoing (H4.7: Dot = move)", other: "Agam / Sthir: staying put" },
  "Missing/runaway person (return, alive/dead, direction)": { type: "AGAM", basis: "a return is incoming (H4.12: Line = returns)" },
  "Child custody & visitation rights in divorce": { type: "AGAM", basis: "receiving custody is incoming" },
  "Bank loan approval, debt relief & lending safety": { type: "AGAM", basis: "a loan approval is incoming (H6.3: Line = approved)", other: "Nirgam: debt leaving (H6.19: Dot = debt leaves)" },
  "Disease cure & recovery speed (Nirgam)": { type: "NIRGAM", basis: "labelled Nirgam in the notes: the disease leaves" },
  "Open enemies, conspiracies, fraud & absconders": { type: "NIRGAM", basis: "enemies defeated (H6.9: Dot = enemies defeated)", other: "Agam: tracing an absconder (H6.13: Line = caught/returns)" },
  "Divorce decree, reconciliation & marital trust": { type: "AGAM", basis: "receiving a decree is incoming (notes 2.2.2; H7.9: Line = decree received)" },
  "Theft confirmation, suspect check & stolen goods return": { type: "AGAM", basis: "stolen goods returning is incoming (H7.16: Line = recovered)" },
  "Non-parental inheritance, MIRAS land & Stree Dhan": { type: "AGAM", basis: "receiving property is incoming (H8.6: Line = received)" },
  "Sacred pilgrimage (Char Dham) & long domestic travel": { type: "NIRGAM", basis: "a journey is outgoing (H9.3, H9.21: Dot = journey occurs)" },
  "Job promotion, transfer, resignation & boss/Guru favor": { type: "AGAM", basis: "a promotion is incoming", other: "Nirgam: transfer or resignation (H10.5, H10.22)" },
  "Buying a house or property abroad (Multi-house)": { type: "AGAM", basis: "acquiring property is incoming (H12.6: Aagam)" },
  "Child overcoming addiction (alcohol/drugs — Multi-house)": { type: "NIRGAM", basis: "the addiction leaves (H12.8: Dot = addiction leaves)" },
  "Child's overseas education / foreign student visa (Multi-house)": { type: "AGAM", basis: "getting the student visa is incoming (notes 2.2.2: visa approval; owner 2026-12-26)", other: "Nirgam: leaving to study abroad" },
  "Elder brother getting a job abroad (Multi-house)": { type: "AGAM", basis: "getting a job is incoming (notes 2.2.2)", other: "Nirgam: leaving for abroad (H12.4 lists both)" },
  "Father getting a job abroad (Multi-house)": { type: "AGAM", basis: "getting a job is incoming (notes 2.2.2)", other: "Nirgam: leaving for abroad (H12.4 lists both)" },
  "Foreign travel, visa, migration & overseas settlement": { type: "NIRGAM", basis: "a foreign trip is outgoing (notes 2.2.2; H12.2, H12.3)" },
  "General prisoner release from jail / bail (Bandi Mukti)": { type: "NIRGAM", basis: "the prisoner walks out (notes 2.2.2; H12.7: Dot = released)" },
  "Getting a job abroad (Querent)": { type: "AGAM", basis: "getting a job is incoming (notes 2.2.2)", other: "Nirgam: leaving for abroad (H12.4 lists both)" },
  "Husband overcoming addiction (alcohol/drugs — Multi-house)": { type: "NIRGAM", basis: "the addiction leaves (H12.8, H12.47)" },
  "Husband's release from jail / custody (Bandi Mukti — Multi-house)": { type: "NIRGAM", basis: "release from custody (H12.46: Dot = released)" },
  "Marrying a foreign national / marriage abroad (Multi-house)": { type: "AGAM", basis: "a marriage is incoming (H7.4: Line = yes)" },
  "Mother getting a job abroad (Multi-house)": { type: "AGAM", basis: "getting a job is incoming (notes 2.2.2)", other: "Nirgam: leaving for abroad (H12.4 lists both)" },
  "Quitting addictions, expenses, debt & evil spirits": { type: "NIRGAM", basis: "the addiction, expense or debt leaves (H12.8, H12.9, H12.10)" },
  "Son or daughter getting a job abroad (Multi-house)": { type: "AGAM", basis: "getting a job is incoming (notes 2.2.2)", other: "Nirgam: leaving for abroad (H12.4 lists both)" },
  "Spouse (Husband/Wife) getting a job abroad (Multi-house)": { type: "AGAM", basis: "getting a job is incoming (notes 2.2.2)", other: "Nirgam: leaving for abroad (H12.4 lists both)" },
  "Younger brother getting a job abroad (Alt. H12+H13+H10)": { type: "AGAM", basis: "getting a job is incoming (notes 2.2.2)", other: "Nirgam: leaving for abroad (H12.5 lists both)" },
  "Younger brother getting a job abroad (Multi-house)": { type: "AGAM", basis: "getting a job is incoming (notes 2.2.2)", other: "Nirgam: leaving for abroad (H12.5 lists both)" },
};

export const DEFAULT_FRAMING: ScenarioFraming = { type: "AGAM", basis: "incoming or not directional (default Agam)" };
