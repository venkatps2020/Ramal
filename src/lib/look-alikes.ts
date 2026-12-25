import { MIX_GROUPS } from "@/lib/data/confusing-pairs";

/** The two houses that most often share a "Don't mix up" group with this one (Houses 1-12). */
export function lookAlikes(house: number): number[] {
  const count = new Map<number, number>();
  for (const g of MIX_GROUPS) {
    const houses = new Set(g.items.map((i) => i.house));
    // A group spanning most houses, such as the body parts, says nothing about which are alike.
    if (!houses.has(house) || houses.size > 6) continue;
    houses.forEach((h) => h !== house && count.set(h, (count.get(h) ?? 0) + 1));
  }
  return Array.from(count).sort((a, b) => b[1] - a[1] || a[0] - b[0]).slice(0, 2).map(([h]) => h).sort((a, b) => a - b);
}
