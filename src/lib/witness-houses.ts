// Display helpers for the four Sakshi (witness) houses, notes section 9.1.
import { NOTES_WITNESS_HOUSES } from "@/lib/data/notes-witness-houses";

export const WITNESS_HOUSE_IDS = [13, 14, 15, 16] as const;

export function witnessName(house: number): string {
  const w = NOTES_WITNESS_HOUSES.find((x) => x.house === house);
  if (!w) return `House ${house}`;
  return w.heading.replace(/^.*?\)\s*/, "").trim(); // text after "(1st Sakshi)"
}

export function witnessTheme(house: number): string {
  const w = NOTES_WITNESS_HOUSES.find((x) => x.house === house);
  if (!w) return `House ${house}`;
  return `Witness -- ${witnessName(house)} (confirms Houses ${w.supports.join(", ")})`;
}

export function isWitnessHouse(house: number): boolean {
  return house >= 13 && house <= 16;
}
