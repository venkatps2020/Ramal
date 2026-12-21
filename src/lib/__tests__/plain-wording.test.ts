import { describe, it, expect } from "vitest";
import { liftPlanetSummary, tidyRemedyItems, plainNature, plainRule, plainRemedyTitle, splitRemedyItem, plainCheatRows } from "@/lib/plain-wording";
import { CHEAT_SHEET } from "@/lib/data/house-pages";

describe("plain wording", () => {
  it("nature", () => {
    expect(plainNature("AtishubhKharij")).toBe("Very lucky, outgoing");
    expect(plainNature("Shubh Sabit*(40% Shubh)")).toBe("Lucky, fixed (40% lucky)");
    expect(plainNature("Ati Ashubh / Munqalib")).toBe("Very unlucky, changing");
    expect(plainNature("Madhyam Ashubh / Sabit")).toBe("Slightly unlucky, fixed");
  });
  it("rule and titles and artefact", () => {
    expect(plainRule("+1 / Direct")).toBe("Add House 1, or read on its own");
    expect(plainRemedyTitle("Mantras & Stotras")).toBe("Prayers to recite");
    expect(plainRemedyTitle("Behavioral & Daily Habits")).toBe("Daily habits");
    expect(plainRemedyTitle("Bedside, Donations & Water Rituals")).toBe("Bedside, giving & water rituals");
    expect(plainRemedyTitle("House-Specific Mercury Remedies")).toBe("House-specific Mercury remedies");
    expect(tidyRemedyItems(["recite Rahu Gayatri Mantra 108 times:", "'Om Shirorupaaya ||'."])).toEqual(["recite Rahu Gayatri Mantra 108 times: 'Om Shirorupaaya ||'."]);
    expect(splitRemedyItem("eat bitter foods 4. consume royal food, 5-star meals")).toEqual(["eat bitter foods", "consume royal food, 5-star meals"]);
  });
  it("cheat sheet has a plain header and no run-together words", () => {
    const table = CHEAT_SHEET.find((b) => b.kind === "table");
    const rows = plainCheatRows((table as { rows: string[][] }).rows);
    expect(rows[0][0]).toBe("House");
    for (const r of rows.slice(1)) expect(r[3]).not.toMatch(/[a-z][A-Z]|Kharij|Dakhil|Sabit|Munqalib|Shubh/);
  });

  it("lifts a planet's own description out of the remedy bullets", () => {
    const r = liftPlanetSummary("Rahu", [{ title: "Habits", items: ["Rahu governs sudden events", "eat meals in the kitchen"] }, { title: "Only", items: ["Rahu governs fear"] }]);
    expect(r.summary).toEqual(["Rahu governs sudden events", "Rahu governs fear"]);
    expect(r.categories).toEqual([{ title: "Habits", items: ["eat meals in the kitchen"] }]);
  });
});
