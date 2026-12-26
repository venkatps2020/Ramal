import { describe, it, expect } from "vitest";
import { HOUSE_INTERPRETATIONS } from "@/lib/data/houses";
import { HOUSE_SUMMARY } from "@/lib/data/houses-summary";
import { HOUSE_PAGES } from "@/lib/data/house-pages";
import { NOTES_WITNESS_HOUSES } from "@/lib/data/notes-witness-houses";

const all = (h: number) => JSON.stringify([HOUSE_INTERPRETATIONS.find((x) => x.id === h), HOUSE_SUMMARY[h]]);

describe("house meanings, Final book pp. 311-314", () => {
  it("has the meanings the book lists", () => {
    expect(all(1)).toMatch(/Loved ones of a brother/);
    expect(all(1)).toMatch(/minute substances/);
    expect(all(3)).toMatch(/Royal palace/);
    expect(all(4)).toMatch(/walls/i);
    expect(all(10)).toMatch(/mastery/i);
  });
  it("keeps House 3's items out of House 2, and the throat out of House 1", () => {
    expect(all(2)).not.toMatch(/messenger|royal palace|king's illness|daughter's friends|children of friends|step.?mother/i);
    expect(all(1)).not.toMatch(/throat/i);
  });
  it("words the witness houses as the book does", () => {
    const text = JSON.stringify([NOTES_WITNESS_HOUSES, HOUSE_PAGES]);
    expect(text).not.toMatch(/wealth of speech/);
    expect(text).toMatch(/enemy's wealth/);
    expect(text).toMatch(/the person asking and the mediator/);
  });
});
