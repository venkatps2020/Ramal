import { describe, expect, it } from "vitest";
import { MIX_GROUPS } from "@/lib/data/confusing-pairs";
import { lookAlikes } from "@/lib/look-alikes";

describe("look-alike houses", () => {
  it("gives two other houses for 1-12 and none for the witnesses", () => {
    for (let house = 1; house <= 16; house++) {
      const others = lookAlikes(house);
      expect(others, `house ${house}`).toHaveLength(house <= 12 ? 2 : 0);
      expect(others).not.toContain(house);
    }
  });

  it("only offers houses that share a mix-up group", () => {
    for (let house = 1; house <= 12; house++) {
      for (const other of lookAlikes(house)) {
        const shared = MIX_GROUPS.some((g) => [house, other].every((h) => g.items.some((i) => i.house === h)));
        expect(shared, `${house} and ${other}`).toBe(true);
      }
    }
  });
});
