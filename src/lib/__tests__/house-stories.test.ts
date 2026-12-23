import { describe, it, expect } from "vitest";
import { CARD_STORIES, STORIES } from "@/lib/data/house-stories";

describe("memory stories", () => {
  it("has a picture and line for every house", () => {
    expect(CARD_STORIES).toHaveLength(16);
  });
  it("walks all twelve houses in each full story", () => {
    for (const s of STORIES.slice(0, 3)) expect(s.scenes).toHaveLength(12);
  });
});
