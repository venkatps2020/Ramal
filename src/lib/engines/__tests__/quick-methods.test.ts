import { describe, it, expect } from "vitest";
import { QUICK } from "@/lib/data/quick-methods";
import { FIGURES } from "@/lib/data/figures";
import { getFigurePattern } from "@/lib/engines/kundali";
import { firstFigure, numberGrid, shodashi, shodashiQuestions, vijadahValue, yantraReading } from "@/lib/engines/quick-methods";

describe("method A + B: first figure alone and Chakravali", () => {
  it("has Shakunavali, Prashnavali and a takeaway for all 16 figures", () => {
    for (let id = 1; id <= 16; id++) {
      const r = firstFigure(id, new Date(2026, 11, 20)); // a Sunday
      expect(r.shakunavali.length, `${id}`).toBeGreaterThan(0);
      expect(r.prashnavali.length).toBeGreaterThan(0);
      expect(r.planetText.length).toBeGreaterThan(20);
    }
  });
  it("Lahyan is Jupiter's: Thursday daytime or Monday night; Sun's figure on a Sunday multiplies", () => {
    expect(firstFigure(1).timing).toMatch(/Thursday.*Monday/);
    expect(firstFigure(2, new Date(2026, 11, 20)).todayIsLordDay).toBe(true);
  });
  it("lords follow the Sthir Kundali (book p. 97): Kabjatul Kharij Ketu, Utpatul Kharij Rahu (owner ruling)", () => {
    expect(firstFigure(3).lord).toBe("Ketu");
    expect(firstFigure(3).timing).toMatch(/Sunday night/);
    expect(firstFigure(12).lord).toBe("Rahu");
    expect(firstFigure(12).timing).toMatch(/Saturday night/);
    expect(firstFigure(3).lordNote).toMatch(/11\.10 names Rahu/);
    expect(firstFigure(1).lordNote).toBeNull();
  });
});

describe("method C: Ramala numerology", () => {
  it("the notes' worked example: 3 then 2 = 32, success after initial failure, Wednesday, else Sunday night", () => {
    const r = numberGrid(3, 2);
    expect(r.answer).toBe("Success after initial failure");
    expect(r.day).toBe("Wednesday");
    expect(r.night).toBe("Sunday");
    expect(Object.keys(QUICK.gridAnswers)).toHaveLength(25);
  });
  it("the notes' yantra example: 9 + 5 + 4 + 9 = 27, remainder 9, success topic row 9", () => {
    const r = yantraReading([9, 5, 4, 9], 2);
    expect(r.remainder).toBe(9);
    expect(r.answer).toBe("Greater success or profit will be there");
  });
  it("each yantra is a 3x3 magic square of 1-9 (rows, columns and diagonals sum to 15)", () => {
    for (const y of QUICK.yantras) {
      expect(y.flat().sort((a, b) => a - b)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9]);
      for (let i = 0; i < 3; i++) {
        expect(y[i][0] + y[i][1] + y[i][2]).toBe(15);
        expect(y[0][i] + y[1][i] + y[2][i]).toBe(15);
      }
      expect(y[0][0] + y[1][1] + y[2][2]).toBe(15);
      expect(y[0][2] + y[1][1] + y[2][0]).toBe(15);
    }
  });
  it("18 topics with 9 answers each", () => {
    expect(QUICK.topics).toHaveLength(18);
    for (const t of QUICK.topics) expect(t.answers.every((a) => a.length > 3)).toBe(true);
  });
});

describe("Ramal Shodashi question chart", () => {
  it("question 1 with Tareekh gives vowel a: 'Your wish will be fulfilled soon.'", () => {
    const r = shodashi(1, 16);
    expect(r.vowel).toBe("a");
    expect(r.answer).toBe("Your wish will be fulfilled soon.");
  });
  it("every question / figure pair has an answer and each figure gives a different vowel", () => {
    for (let q = 1; q <= 16; q++) {
      const vowels = new Set(FIGURES.map((f) => shodashi(q, f.id).vowel));
      expect(vowels.size).toBe(16);
      for (const f of FIGURES) expect(shodashi(q, f.id).answer.length).toBeGreaterThan(5);
    }
  });
  it("questions 6 and 7 are paired with the answers that address them", () => {
    const qs = shodashiQuestions();
    expect(qs[5].text).toMatch(/stolen/i);
    expect(qs[6].text).toMatch(/sincere/i);
    const theft = FIGURES.filter((f) => /stolen|theft|lost|recover|property|money|item/i.test(shodashi(6, f.id).answer)).length;
    const friend = FIGURES.filter((f) => /friend|sincere|deceit|trust|liar|straightforward|person/i.test(shodashi(7, f.id).answer)).length;
    expect(theft).toBeGreaterThanOrEqual(12);
    expect(friend).toBeGreaterThanOrEqual(12);
  });
});

describe("Vijadah row time chart (notes 2.10 = Final book p. 277)", () => {
  it("place 1 Farha = 1 day; place 16 Jamaat = 136 years; each row steps by 1 across", () => {
    expect(vijadahValue(getFigurePattern(5), 1)).toEqual({ value: 1, unit: "days" });
    expect(vijadahValue(getFigurePattern(4), 16)).toEqual({ value: 136, unit: "years" });
    expect(vijadahValue(getFigurePattern(1), 6)).toEqual({ value: 17, unit: "weeks" });
    for (const row of QUICK.vijadah) for (let c = 1; c < 16; c++) expect(row[c] - row[c - 1]).toBe(1);
    expect(QUICK.vijadah.map((r) => r[0])).toEqual([1, 2, 4, 7, 11, 16, 22, 29, 37, 46, 56, 67, 79, 92, 106, 121]);
    expect(new Set(QUICK.vijadahFaces).size).toBe(16);
  });
});
