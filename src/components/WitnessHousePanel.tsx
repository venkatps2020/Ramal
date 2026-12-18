import { NOTES_WITNESS_HOUSES } from "@/lib/data/notes-witness-houses";
import { witnessName } from "@/lib/witness-houses";

/** Detail for Houses 13-16 (Sakshi / witness houses), notes section 9.1. */
export default function WitnessHousePanel({ houseId }: { houseId: number }) {
  const w = NOTES_WITNESS_HOUSES.find((x) => x.house === houseId);
  if (!w) return null;
  return (
    <div className="mt-2 max-w-prose space-y-1 rounded-lg border border-black/10 p-3 text-sm dark:border-white/10">
      <div className="font-medium">
        House {w.house} -- {witnessName(w.house)}
      </div>
      <div className="text-xs text-black/50 dark:text-white/50">
        {w.patternPlanetNature} -- supports {w.supportsLabel}
      </div>
      <p className="text-black/70 dark:text-white/70">{w.usage}</p>
      <p className="text-xs italic text-black/45 dark:text-white/45">
        Witness houses are read directly (no House 1 added) to confirm the result of the houses they support.
      </p>
    </div>
  );
}
