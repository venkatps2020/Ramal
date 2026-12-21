import { describe, it, expect } from "vitest";
import { plainSummary } from "@/lib/plain-summary";
import { runPrediction } from "@/lib/engines/predict";

describe("plainSummary", () => {
  it("gives a yes/no headline in plain words for a normal cast", () => {
    const r = runPrediction({ draw: { figureIds: [2, 13, 14, 5] } as never, questionHouse: 2, questionType: "AGAM" });
    const s = plainSummary(r, 2, "AGAM");
    expect(s.headline).toMatch(/Yes|No|cannot/);
    expect(s.lines.length).toBeGreaterThan(0);
  });
});
