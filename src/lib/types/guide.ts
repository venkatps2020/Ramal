import type { PageBlock } from "@/lib/types/house-pages";
export interface PlanetRemedies {
  planet: string;
  /** e.g. "Sun (Surya)" */
  name: string;
  significations: string[];
  helps: string;
  categories: Array<{ title: string; items: string[] }>;
}
export interface GuideData {
  guide: Array<{ title: string; blocks: PageBlock[] }>;
  remedyIntro: PageBlock[];
  planets: PlanetRemedies[];
  rituals: PageBlock[];
  beforeCasting: { golden: string; invocation: string; boundaries: Array<{ rule: string; detail: string; why: string }> };
}
