import { plainCheatRows } from "@/lib/plain-wording";
import PageBlocks from "@/components/PageBlocks";
import { CHEAT_SHEET } from "@/lib/data/house-pages";
import HouseGrid from "@/components/HouseGrid";
import HouseFinderPanel from "@/components/HouseFinderPanel";

const CHEAT_BLOCKS = CHEAT_SHEET.map((b) =>
  b.kind === "table"
    ? { ...b, rows: plainCheatRows(b.rows) }
    : b.kind === "p"
      ? { ...b, text: "A one-page summary of all 16 houses: the figure each one belongs to, what it covers, the body part, which house confirms it and how it is read." }
      : b
);

export default function HousesIndex() {
  return (
    <div className="space-y-8">
      <div>
        <h1 className="font-display text-3xl font-semibold tracking-tight">Life Areas: the 16 Houses</h1>
        <p className="mt-1 max-w-prose text-sm text-black/60 dark:text-white/60">
          Each of the 16 houses stands for an area of life, such as money, family, health or career. Open a house to see what it covers, the questions people ask about it, and the readings for your chart.
        </p>
      </div>
      <HouseFinderPanel linkHouses />
      <HouseGrid />
      <details className="card">
        <summary className="section-title cursor-pointer">House summary table: figure, topics and body part (tap to show or hide)</summary>
        <div className="mt-3">
          <PageBlocks blocks={CHEAT_BLOCKS} />
        </div>
      </details>
    </div>
  );
}
