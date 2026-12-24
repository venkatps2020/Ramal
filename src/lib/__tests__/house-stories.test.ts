import { describe, it, expect } from "vitest";
import { CARD_STORIES, STORIES } from "@/lib/data/house-stories";

describe("memory stories", () => {
  it("has a picture and line for every house", () => {
    expect(CARD_STORIES).toHaveLength(16);
  });
  it("has a second paragraph for houses 1-12 only", () => {
    expect(CARD_STORIES.map((c) => Boolean(c.more))).toEqual(CARD_STORIES.map((_, i) => i < 12));
  });
  it("shows the planet in the heading, never inside the tale", () => {
    CARD_STORIES.forEach((c, i) => {
      expect(c.planet, `House ${i + 1}`).toBeTruthy();
      expect(`${c.tale} ${c.more ?? ""}`).not.toMatch(/\b(Guru \(|Surya|Ketu|Budh|Shukra|Shani|Mangal|Chandra|Rahu)\b/);
    });
  });
  it("walks all twelve houses in each full story", () => {
    for (const s of STORIES.filter((s) => !s.title.includes("families") && !s.title.includes("big tales"))) expect(s.scenes, s.title).toHaveLength(12);
  });
  it("pairs every underline marker", () => {
    const texts = [...CARD_STORIES.map((c) => c.line), ...CARD_STORIES.map((c) => c.tale), ...CARD_STORIES.flatMap((c) => c.more ?? []), ...STORIES.flatMap((s) => s.scenes.map((c) => c.text))];
    for (const t of texts) {
      expect(t.split("*").length % 2, t).toBe(1);
      expect(t).toContain("*");
    }
  });
});
