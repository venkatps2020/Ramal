// One-line, plain-English readings of a figure and of a house, built only from fields already in the app's sourced data
// (Sthir Kundali: Final book p. 97; house themes: the Houses Summary). Nothing here adds a new meaning.
import { FIGURES } from "@/lib/data/figures";
import { HOUSE_INTERPRETATIONS } from "@/lib/data/houses";

const FLOW: Record<string, string> = {
  DAKHIL: "inward: things come to you",
  KHARIJ: "outward: things go away",
  SABIT: "fixed: things stay as they are",
  MUNQALIB: "changing: things shift",
};

/** e.g. "Extremely auspicious · inward: things come to you · Fire, East · ruled by Jupiter". */
export function figureOneLiner(id: number): string {
  const f = FIGURES.find((x) => x.id === id);
  if (!f) return "";
  const aus = f.auspiciousness.charAt(0) + f.auspiciousness.slice(1).toLowerCase();
  return `${aus} · ${FLOW[f.nature] ?? f.meaning.toLowerCase()} · ${f.element}, ${f.direction} · ruled by ${f.lord}`;
}

const first = (s: string, n: number) =>
  s
    .split(";")
    .map((x) => x.trim())
    .filter(Boolean)
    .slice(0, n);

/** What a house is about, e.g. "House 7: Spouse / Partner. Often asked: ...". */
export function houseOneLiner(house: number): string {
  const h = HOUSE_INTERPRETATIONS.find((x) => x.id === house);
  if (!h) return `House ${house}: a supporting (witness) house that confirms the result of the houses it backs.`;
  const asked = first(h.primaryQuestionUse, 2);
  return `House ${house}: ${h.primaryTheme}.${asked.length ? ` Often asked: ${asked.join("; ")}` : ""}`;
}
