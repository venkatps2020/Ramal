import { describe, it, expect } from "vitest";
import { searchRelationships } from "@/lib/relationship-search";

describe("searchRelationships", () => {
  it("returns all 124 with no filters", () => {
    expect(searchRelationships("")).toHaveLength(124);
  });
  it("matches relationship names", () => {
    const r = searchRelationships("father");
    expect(r.length).toBeGreaterThan(3);
    expect(r.some((x) => x.relation === "Father" && x.targetHouse === 4)).toBe(true);
  });
  it("requires every word to match", () => {
    expect(searchRelationships("father zzzz")).toHaveLength(0);
  });
  it("filters by target house", () => {
    const r = searchRelationships("", 10);
    expect(r.length).toBeGreaterThan(0);
    for (const x of r) expect(x.targetHouse).toBe(10);
    expect(r.some((x) => x.relation === "Mother")).toBe(true);
  });
  it("combines query and house filter", () => {
    const r = searchRelationships("mother", 10);
    for (const x of r) expect(x.targetHouse).toBe(10);
  });
});
