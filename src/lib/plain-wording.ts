// Everyday wording for display only. The source data (notes) is never edited; these functions rewrite it on screen.

const PLANETS = /\b(sun|moon|mars|mercury|jupiter|venus|saturn|rahu|ketu)\b/gi;
/** Remedy group titles, e.g. "Donations, Jal Pravah & Family Gifts" -> "Giving, flowing water & family gifts". */
export function plainRemedyTitle(t: string): string {
  let r = t
    .replace(/Behavioral/g, "Daily habits")
    .replace(/Donations/g, "Giving")
    .replace(/Jal Pravah/g, "flowing water")
    .replace(/Mantras & Stotras/g, "Prayers to recite")
    .replace(/Mantras?|Stotras/g, "prayers")
    .replace(/Talismans/g, "lucky charms")
    .replace(/Rituals/g, "rituals")
    .replace(/Tilak/g, "forehead mark")
    .replace(/Grooming/g, "personal care")
    .replace(/Diet/g, "food")
    .replace(/Clothing/g, "clothes")
    .replace(/Lifestyle/g, "lifestyle");
  r = r.toLowerCase().replace(PLANETS, (m) => m[0].toUpperCase() + m.slice(1));
  // "Daily habits & daily habits" (from "Behavioral & Daily Habits") -> "Daily habits"
  r = r.replace(/^(.+?) & \1$/, "$1");
  return r.charAt(0).toUpperCase() + r.slice(1);
}

/** Joins an item ending in ":" with the next one (a mantra that was split from its lead-in). */
export function tidyRemedyItems(items: string[]): string[] {
  const flat = items.flatMap(splitRemedyItem);
  const out: string[] = [];
  for (const it of flat) {
    if (out.length && out[out.length - 1].endsWith(":")) out[out.length - 1] += " " + it;
    else out.push(it);
  }
  return out;
}

/** Splits list items that were run together by a numbering artefact ("... foods 4. consume royal food ..."). */
export function splitRemedyItem(it: string): string[] {
  return it.split(" | ").flatMap((x) => x.split(/\s+\d+\.\s+(?=[a-zA-Z])/)).map((x) => x.trim()).filter(Boolean);
}

const LUCK: Array<[RegExp, string]> = [
  [/Ati Ashubh/g, "Very unlucky"],
  [/Atishubh/g, "Very lucky"],
  [/Madhyam\s*Ashubh/g, "Slightly unlucky"],
  [/Madhyam\s*Shubh/g, "Slightly lucky"],
  [/Madhyam/g, "Neutral"],
  [/Ashubh/g, "Unlucky"],
  [/Shubh/g, "Lucky"],
  [/Kharij/g, "outgoing"],
  [/Dakhil/g, "incoming"],
  [/Sabit/g, "fixed"],
  [/Munqalib/g, "changing"],
];
/** "Atishubh / Kharij" -> "Very lucky, outgoing". */
export function plainNature(t: string): string {
  let r = t.replace(/([a-z])(Kharij|Dakhil|Sabit|Munqalib)/g, "$1 $2").replace(/\s*\/\s*/g, " ");
  for (const [re, w] of LUCK) r = r.replace(re, w);
  return r.replace(/([a-z])\s+(outgoing|incoming|fixed|changing)/g, "$1, $2").replace(/\*?\(40% Lucky\)/, " (40% lucky)").replace(/\*\(Neutral\)/, " (neutral)").replace(/\*/g, "");
}

const RULE: Record<string, string> = {
  "+1": "Add House 1",
  "+1 / Direct": "Add House 1, or read on its own",
  "NO +1 (Direct)": "Read on its own (never add House 1)",
  "+1 (Check Always)": "Add House 1; always check this house",
  "+1 (Universal)": "Add House 1 (works for any wish)",
  "Direct Witness": "Read on its own (confirms)",
  "Direct Judge": "Read on its own (the judge)",
};
export const plainRule = (t: string) => RULE[t.trim()] ?? t;

const HEAD: Record<string, string> = {
  "H#": "House",
  "Shakal (Sanskrit)": "Figure",
  "Pattern & Elem": "Pattern & element",
  Nature: "Luck and direction of flow",
  "Primary Domains & Relatives": "What it covers",
  "Body Part": "Body part",
  Witness: "Confirmed by",
  Rule: "How it is read",
};

/** Cheat-sheet table rows in everyday words (header row first). */
export function plainCheatRows(rows: string[][]): string[][] {
  return rows.map((r, i) =>
    i === 0
      ? r.map((c) => HEAD[c] ?? c)
      : r.map((c, k) => (k === 3 ? plainNature(c) : k === 8 ? plainRule(c) : k === 7 && /^H\d+$/.test(c) ? c.replace("H", "House ") : c))
  );
}

/** Some planets list a one-line description ("Rahu governs ...") as the first remedy bullet. Lifts it out so it reads as a description. */
export function liftPlanetSummary<T extends { items: string[] }>(planet: string, categories: T[]): { summary: string[]; categories: T[] } {
  const re = new RegExp(`^${planet} (governs|represents|is) `, "i");
  const summary: string[] = [];
  const cleaned = categories
    .map((c) => {
      const keep: string[] = [];
      for (const it of c.items.flatMap(splitRemedyItem)) (re.test(it) ? summary : keep).push(it);
      return { ...c, items: keep };
    })
    .filter((c) => c.items.length > 0);
  return { summary, categories: cleaned };
}
