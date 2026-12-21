import { describe, expect, it } from "vitest";
import { approxDate, plainTiming } from "@/lib/plain-timing";

describe("plain timing", () => {
  it("words the years, months and days", () => {
    expect(plainTiming({ years: 0, months: 2, days: 10 })).toBe("about 2 months and 10 days");
    expect(plainTiming({ years: 1, months: 1, days: 1 })).toBe("about 1 year, 1 month and 1 day");
    expect(plainTiming({ years: 0, months: 0, days: 4 })).toBe("about 4 days");
    expect(plainTiming({ years: 0, months: 0, days: 0 })).toBe("right away (within the day)");
  });
  it("adds the timing to a start date, clamping the month end", () => {
    expect(approxDate({ years: 0, months: 2, days: 10 }, new Date(2026, 11, 21))).toBe("around 3 March 2027");
    expect(approxDate({ years: 1, months: 0, days: 0 }, new Date(2026, 0, 31))).toBe("around 31 January 2027");
    expect(approxDate({ years: 0, months: 1, days: 0 }, new Date(2026, 0, 31))).toBe("around 28 February 2026");
  });
});

import { houseOneLiner, figureOneLiner } from "@/lib/plain-figure";
import { readingStrength } from "@/lib/confidence";
import { runPrediction } from "@/lib/engines/predict";
import { buildShareText } from "@/lib/share-text";

describe("plain figure and house lines", () => {
  it("builds one-liners from sourced fields", () => {
    expect(figureOneLiner(1)).toBe("Extremely auspicious · outward: things go away · Fire, East · ruled by Jupiter");
    expect(houseOneLiner(1)).toMatch(/^House 1: Self/);
    expect(houseOneLiner(13)).toMatch(/witness/);
  });
});

describe("reading strength and share text", () => {
  const r = runPrediction({ draw: { figureIds: [1, 2, 3, 4] }, questionHouse: 7, questionType: "AGAM", shortTiming: false });
  it("labels by net checks without changing the answer", () => {
    if (r.status === "YES" || r.status === "NO") {
      expect(readingStrength(r, { supports: 3, weakens: 0, total: 5 })!.label).toBe(`Strong ${r.status === "YES" ? "Yes" : "No"}`);
      expect(readingStrength(r, { supports: 0, weakens: 2, total: 5 })!.label).toMatch(/with cautions/);
    }
  });
  it("writes a pasteable summary", () => {
    const t = buildShareText({ result: r, figureIds: [1, 2, 3, 4], house: 7, type: "AGAM", questionLabel: "Will it work?", shortTiming: false, strength: readingStrength(r, { supports: 2, weakens: 1, total: 5 }), today: new Date(2026, 11, 21) });
    expect(t).toMatch(/Ramal reading/);
    expect(t).toMatch(/Question: Will it work\?/);
    expect(t).toMatch(/Answer: /);
  });
});
