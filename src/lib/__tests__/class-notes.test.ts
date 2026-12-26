import { describe, it, expect } from "vitest";
import { CLASS_RULES } from "@/lib/data/class-notes";
import { CLASSICAL_RULES } from "@/lib/data/house-rules";
import { bookRule, bookSetup } from "@/lib/book-questions";
import { classNotes, readRule } from "@/lib/engines/house-rules";
import { buildPrashnaKundali } from "@/lib/engines/kundali";
import { search } from "@/lib/question-index";

const chart = buildPrashnaKundali([1, 2, 3, 5]).chart;

describe("class notes", () => {
  it("adds the business question without touching the book's 101", () => {
    expect(CLASSICAL_RULES).toHaveLength(101);
    const r = bookRule(bookSetup(CLASS_RULES[0]).questionKey)!;
    expect(r.key).toBe("class.2A");
    expect(readRule(r, chart).lines.length).toBeGreaterThan(0);
    expect(Object.keys(r.parts![0].table!)).toHaveLength(16);
  });
  it("is found by everyday words", () => {
    expect(search("bank guarantee")[0].entry.id).toBe("qbook:6.4");
    expect(search("which business will bring profit")[0].entry.id).toBe("qbook:class.2A");
  });
  it("shows notes only where the class taught them", () => {
    const rule = (k: string) => CLASSICAL_RULES.find((r) => r.key === k)!;
    for (const k of ["5.2", "5.8", "6.4"]) expect(classNotes(rule(k), chart, readRule(rule(k), chart))).toHaveLength(1);
    expect(classNotes(rule("5.3"), chart, readRule(rule("5.3"), chart))).toEqual([]);
  });
});
