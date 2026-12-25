import { describe, it, expect } from "vitest";
import { MIX_GROUPS, MIX_SECTIONS } from "@/lib/data/confusing-pairs";

describe("don't mix up headings", () => {
  it("places every group under exactly one heading, in alphabetical order", () => {
    const names = MIX_SECTIONS.flatMap((s) => s.groups.map((g) => g.name));
    expect([...names].sort()).toEqual(MIX_GROUPS.map((g) => g.name).sort());
    const sorted = (list: string[]) => [...list].sort((a, b) => a.localeCompare(b));
    expect(MIX_SECTIONS.map((s) => s.heading)).toEqual(sorted(MIX_SECTIONS.map((s) => s.heading)));
    for (const s of MIX_SECTIONS) expect(s.groups.map((g) => g.name)).toEqual(sorted(s.groups.map((g) => g.name)));
  });
});
