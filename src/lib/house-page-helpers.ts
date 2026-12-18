import { HOUSE_PAGES } from "@/lib/data/house-pages";
import { NOTES_WITNESS_HOUSES } from "@/lib/data/notes-witness-houses";

export const LAST_CAST_KEY = "ramal.lastCast";
const TRIKONA: Record<number, { name: string; houses: number[]; witness: number }> = {
  1: { name: "Dharma Trikona", houses: [1, 5, 9], witness: 13 },
  2: { name: "Artha Trikona", houses: [2, 6, 10], witness: 14 },
  3: { name: "Kama Trikona", houses: [3, 7, 11], witness: 15 },
  0: { name: "Moksha Trikona", houses: [4, 8, 12], witness: 16 },
};
export function trikonaOf(h: number) {
  if (h >= 13) return Object.values(TRIKONA).find((t) => t.witness === h)!;
  return TRIKONA[h % 4];
}
/** The notes print section titles in capitals; show them in title case ("HOUSE OF WEALTH" -> "House of Wealth"). */
function titleCase(t: string): string {
  const small = new Set(["of", "and", "the", "ka", "ki", "ke", "ul", "&"]);
  return t
    .toLowerCase()
    .split(/(\s+|\/|\(|-)/)
    .map((w, i) => (i > 0 && small.has(w) ? w : w.charAt(0).toUpperCase() + w.slice(1)))
    .join("");
}
export function pageTitle(h: number): string {
  if (h >= 13) {
    // "13th House (1st Sakshi)Naki / Naqi (Aara)" -> "House 13: Naki / Naqi (Aara) — 1st Sakshi (Witness)"
    const w = NOTES_WITNESS_HOUSES.find((x) => x.house === h)!;
    const m = w.heading.match(/^\d+\w+ House \(([^)]+)\)\s*(.+)$/);
    return m ? `House ${h}: ${m[2]} — ${m[1]} (Witness)` : `Witness House ${h}`;
  }
  const raw = HOUSE_PAGES[h].title.replace(/^SECTION \d+\.\d+\s*—\s*/, "").replace(/\s*Card #\d+.*$/, "");
  return raw === raw.toUpperCase() ? titleCase(raw) : raw;
}
