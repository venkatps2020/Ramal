import { describe, it, expect, beforeEach } from "vitest";

const store = new Map<string, string>();
(globalThis as unknown as { window: unknown }).window = {
  localStorage: { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v), removeItem: (k: string) => void store.delete(k) },
};
import { deleteSaved, loadSaved, renameSaved, saveReading } from "@/lib/saved-readings";

const base = { note: "", figureIds: [1, 2, 3, 4] as [number, number, number, number], questionHouse: 2, questionType: "AGAM" as const, method: "AUTO" as const, formulaHouses: null, topicNo: null, questionKey: null, scenarioIndex: null, questionLabel: null, shortTiming: false, gender: "FEMALE" as const, answer: "Yes" };

describe("saved readings", () => {
  beforeEach(() => store.clear());
  it("saves newest first, keeps more than 10, renames and deletes", () => {
    for (let i = 0; i < 12; i++) saveReading({ ...base, name: `r${i}` });
    const all = loadSaved();
    expect(all).toHaveLength(12);
    expect(all[0].name).toBe("r11");
    const id = all[0].id;
    expect(renameSaved(id, "  New name ")[0].name).toBe("New name");
    expect(deleteSaved(id)).toHaveLength(11);
  });
  it("gives an unnamed reading a default name and survives bad stored data", () => {
    expect(saveReading({ ...base, name: "  " })[0].name).toBe("Untitled reading");
    store.set("ramal.savedReadings.v1", "not json");
    expect(loadSaved()).toEqual([]);
  });
});
