import { describe, it, expect } from "vitest";
import { INDEX, LIFE_AREAS, queryGroups, search, searchArea, stem } from "@/lib/question-index";

describe("question index", () => {
  it("indexes every source once", () => {
    const by = (k: string) => INDEX.filter((e) => e.kind === k).length;
    expect(by("QUESTION")).toBe(826 - 50); // 800 notes + 26 added, minus 50 removed duplicates
    expect(by("SCENARIO")).toBe(102);
    expect(by("RELATIVE")).toBe(124);
    expect(by("HOUSE")).toBe(16);
    expect(by("TOPIC")).toBeGreaterThanOrEqual(29);
    expect(new Set(INDEX.map((e) => e.id)).size).toBe(INDEX.length);
  });
  it("stems and drops filler words", () => {
    expect(stem("marriages")).toBe(stem("marriage"));
    expect(stem("studies")).toBe(stem("study"));
    expect(queryGroups("will I get the job").map((g) => g.word)).toEqual(["job"]);
  });
  it("everyday words find the notes' vocabulary", () => {
    const wife = search("will my wife come back");
    expect(wife.length).toBeGreaterThan(0);
    expect(wife.slice(0, 10).some((h) => /spouse|marri|partner|wife/i.test(h.entry.title + h.entry.detail))).toBe(true);
    const abroad = search("job abroad");
    expect(abroad[0].entry.title).toMatch(/abroad|foreign/i);
    const sick = search("sick father");
    expect(sick[0].matched).toBe(2);
  });
  it("full matches come before partial ones, and partial ones say what is missing", () => {
    const hits = search("loan zebra");
    expect(hits.length).toBeGreaterThan(0);
    expect(hits[0].missing).toEqual(["zebra"]);
    const two = search("court case");
    expect(two[0].matched).toBe(two[0].of);
  });
  it("relatives and houses are searchable", () => {
    expect(search("grandfather", { kinds: ["RELATIVE"] }).length).toBeGreaterThan(0);
    expect(search("wealth", { kinds: ["HOUSE"] })[0].entry.house).toBe(2);
  });
  it("every life area finds questions", () => {
    for (const a of LIFE_AREAS) expect(searchArea(a.id).length, a.id).toBeGreaterThan(5);
  });
});
describe("phrases", () => {
  it("\"come back\" means return, not back pain", () => {
    const hits = search("will my wife come back");
    expect(hits[0].matched).toBe(hits[0].of);
    expect(hits.slice(0, 5).every((h) => !/back pain|spinal|lumbar/i.test(h.entry.title))).toBe(true);
  });
});
