// Linking a reading to the notes' remedies (chapter 4). Remedies are guidance offered after a reading; they are not
// part of the judgement. The planet of a figure is its Sthir Kundali lord (notes 2.1, Final book p. 97).
import { FIGURES } from "@/lib/data/figures";
import { GUIDE } from "@/lib/data/practitioner-guide";
import { patternToFigureId } from "@/lib/engines/casting";
import type { PlanetRemedies } from "@/lib/types/guide";
import type { FigurePattern } from "@/lib/types";

export function remediesFor(planet: string): PlanetRemedies | undefined {
  return GUIDE.planets.find((p) => p.planet === planet);
}
export function figuresOfPlanet(planet: string) {
  return FIGURES.filter((f) => f.lord === planet);
}
/** Notes 4.1, Mercury: "House-Specific Mercury Remedies" for Houses 3, 8 and 12 (avoid green when afflicted there). */
export function houseSpecific(planet: string, house: number): string | null {
  const p = remediesFor(planet);
  const cat = p?.categories.find((c) => /House-Specific/.test(c.title));
  if (!cat) return null;
  const part = cat.items
    .join(" | ")
    .split("|")
    .map((s) => s.trim())
    .find((s) => s.startsWith(`House ${house}`));
  return part ?? null;
}
export interface RemedyHint {
  planet: string;
  why: string;
  helps: string;
  houseNote: string | null;
}
/** Planets behind a reading: the lord of the result figure and of the question house's figure. */
export function remedyHints(house: number, houseFigure: FigurePattern, result: FigurePattern): RemedyHint[] {
  const out: RemedyHint[] = [];
  const add = (p: FigurePattern, why: string) => {
    const f = FIGURES.find((x) => x.id === patternToFigureId(p))!;
    const r = remediesFor(f.lord);
    if (!r) return;
    const existing = out.find((o) => o.planet === f.lord);
    if (existing) {
      existing.why += `; ${why.replace(/^The /, "the ")}`;
      return;
    }
    out.push({ planet: f.lord, why: `${why} ${f.sourceName} is ruled by ${f.lord}`, helps: r.helps, houseNote: houseSpecific(f.lord, house) });
  };
  add(result, "The result figure");
  add(houseFigure, `The figure in House ${house}`);
  return out;
}
