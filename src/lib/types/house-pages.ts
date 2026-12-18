/** A paragraph or a table from the notes, as extracted by scripts/extract-house-pages.py. */
export type PageBlock = { kind: "p"; text: string } | { kind: "box"; paras: string[] } | { kind: "table"; rows: string[][] };
export interface HousePageSection {
  title: string;
  blocks: PageBlock[];
}
export interface HousePage {
  house: number;
  /** Notes section number, e.g. "5.2" (House 5) or "9.1" (witness houses). */
  section: string;
  title: string;
  subsections: HousePageSection[];
}
