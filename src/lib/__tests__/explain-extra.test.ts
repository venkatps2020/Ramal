import { describe, it, expect } from "vitest";
import { explainChainSteps, explainFormulaHouses } from "@/lib/explain";
import { resolveChain } from "@/lib/engines/chaining";
import { buildPrashnaKundali } from "@/lib/engines/kundali";

describe("explain helpers", () => {
  it("chain steps show Start + N - 1 and wrap past 16", () => {
    const c = resolveChain(4, [3, 14]);
    const lines = explainChainSteps(c.path, [3, 14], c.final);
    expect(lines[0]).toContain("House 4 + 3 - 1 = 6");
    expect(lines[1]).toContain("subtract 16");
    expect(lines.at(-1)).toContain(`House ${c.final}`);
  });
  it("formula houses: direct vs added", () => {
    const { chart } = buildPrashnaKundali([1, 2, 3, 4]);
    expect(explainFormulaHouses(chart, [5])[0]).toContain("read directly");
    expect(explainFormulaHouses(chart, [1, 4]).join(" ")).toContain("H1 + H4");
    expect(explainFormulaHouses(chart, [])).toEqual([]);
  });
});
