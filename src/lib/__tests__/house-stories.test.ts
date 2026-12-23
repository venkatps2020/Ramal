import { describe, it, expect } from "vitest";
import { CARD_STORIES, STORIES } from "@/lib/data/house-stories";

describe("memory stories", () => {
  it("has a picture and line for every house", () => {
    expect(CARD_STORIES).toHaveLength(16);
  });
  it("walks all twelve houses in each full story", () => {
    for (const s of STORIES.filter((s) => !s.title.includes("families") && !s.title.includes("big tales"))) expect(s.scenes, s.title).toHaveLength(12);
  });
  it("pairs every underline marker", () => {
    const texts = [...CARD_STORIES.map((c) => c.line), ...CARD_STORIES.map((c) => c.tale), ...STORIES.flatMap((s) => s.scenes.map((c) => c.text))];
    for (const t of texts) {
      expect(t.split("*").length % 2, t).toBe(1);
      expect(t).toContain("*");
    }
  });
});
