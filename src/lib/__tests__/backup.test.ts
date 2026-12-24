import { describe, it, expect } from "vitest";
import { makeBackup, readBackup, restoreBackup } from "@/lib/backup";

const store = (init: Record<string, unknown> = {}) => {
  const m = new Map(Object.entries(init).map(([k, v]) => [k, JSON.stringify(v)]));
  return { getItem: (k: string) => m.get(k) ?? null, setItem: (k: string, v: string) => void m.set(k, v), read: (k: string) => JSON.parse(m.get(k) ?? "null") };
};
const reading = (id: string, day: string) => ({ id, name: id, savedAt: day, figureIds: [1, 2, 3, 4] });
const SAVED = "ramal.savedReadings.v1";
const WORDS = "ramal.myWords.v1";
const PROGRESS = "ramal.progress.v1";

describe("backup and restore", () => {
  const file = makeBackup(store({ [SAVED]: [reading("a", "2026-01-02"), reading("b", "2026-01-03")], [WORDS]: { 1: "old", 2: "gold" }, [PROGRESS]: { 1: { right: 3, asked: 4 } }, other: 1 }));

  it("round-trips through text and takes only the app's own keys", () => {
    expect(readBackup(JSON.stringify(file))).toEqual(file);
    expect(Object.keys(file.data)).not.toContain("other");
  });

  it("merges without deleting, and restoring twice changes nothing more", () => {
    const here = store({ [SAVED]: [reading("b", "2026-01-03"), reading("c", "2026-01-04")], [WORDS]: { 1: "mine" }, [PROGRESS]: { 1: { right: 1, asked: 9 } } });
    expect(restoreBackup(here, file).readings).toBe(1);
    expect(here.read(SAVED).map((r: { id: string }) => r.id)).toEqual(["c", "b", "a"]);
    expect(here.read(WORDS)).toEqual({ 1: "mine", 2: "gold" });
    expect(here.read(PROGRESS)).toEqual({ 1: { right: 1, asked: 9 } });
    expect(restoreBackup(here, file).readings).toBe(0);
  });

  it("refuses other files and skips damaged entries", () => {
    expect(readBackup("not json")).toBeNull();
    expect(readBackup('{"app":"other","version":1,"data":{}}')).toBeNull();
    const here = store();
    restoreBackup(here, { ...file, data: { [SAVED]: [{ id: "x" }, reading("ok", "2026-01-01")] } });
    expect(here.read(SAVED)).toHaveLength(1);
  });
});
