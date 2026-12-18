import { describe, it, expect } from "vitest";
import { GUIDE } from "@/lib/data/practitioner-guide";
import { getFigurePattern } from "@/lib/engines/kundali";
import { figuresOfPlanet, houseSpecific, remedyHints, remediesFor } from "@/lib/remedies";

describe("practitioner guide and remedies data", () => {
  it("has chapter 1's five sections, nine planets and the before-casting rules", () => {
    expect(GUIDE.guide.map((s) => s.title.split(" ")[0])).toEqual(["1.1", "1.2", "1.3", "1.4", "1.5"]);
    expect(GUIDE.planets.map((p) => p.planet)).toEqual(["Sun", "Moon", "Mars", "Jupiter", "Mercury", "Venus", "Saturn", "Rahu", "Ketu"]);
    for (const p of GUIDE.planets) expect(p.categories.length, p.planet).toBeGreaterThanOrEqual(3);
    expect(GUIDE.beforeCasting.boundaries).toHaveLength(6);
    expect(GUIDE.beforeCasting.invocation).toMatch(/3 times .*6 times .*9 times/);
    expect(/[\u0900-\u097F]/.test(JSON.stringify(GUIDE))).toBe(false);
  });
  it("every planet rules at least one figure; Rahu and Ketu follow p. 97", () => {
    expect(figuresOfPlanet("Ketu").map((f) => f.id)).toEqual([3]);
    expect(figuresOfPlanet("Rahu").map((f) => f.id)).toEqual([12]);
    for (const p of GUIDE.planets) expect(figuresOfPlanet(p.planet).length, p.planet).toBeGreaterThan(0);
  });
  it("Mercury has house-specific remedies for Houses 3, 8 and 12 only", () => {
    expect(houseSpecific("Mercury", 3)).toMatch(/avoid green/i);
    expect(houseSpecific("Mercury", 8)).toMatch(/nose/i);
    expect(houseSpecific("Mercury", 12)).toMatch(/yellow thread/i);
    expect(houseSpecific("Mercury", 5)).toBeNull();
    expect(houseSpecific("Sun", 3)).toBeNull();
  });
  it("remedy hints name the planets of the result and the question-house figure, once each", () => {
    const h = remedyHints(3, getFigurePattern(4), getFigurePattern(15)); // Jamaat and Ijtima: both Mercury
    expect(h).toHaveLength(1);
    expect(h[0].planet).toBe("Mercury");
    expect(h[0].houseNote).toMatch(/green/i);
    const two = remedyHints(10, getFigurePattern(1), getFigurePattern(8)); // Lahyan Jupiter, Humra Mars
    expect(two.map((x) => x.planet)).toEqual(["Mars", "Jupiter"]);
    expect(remediesFor("Saturn")?.helps.length).toBeGreaterThan(20);
  });
});
