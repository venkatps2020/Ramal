import { CHEAT_SHEET } from "@/lib/data/house-pages";
import { plainCheatRows } from "@/lib/plain-wording";

const table = CHEAT_SHEET.find((b) => b.kind === "table");
const ROWS = table && table.kind === "table" ? plainCheatRows(table.rows).slice(1) : [];

/** One-page quick reference for all 16 houses: figure, what it covers, body part, planet, confirming house.
 *  Same data as the Life Areas cheat sheet, trimmed to the columns needed at a glance. */
export default function HouseCheatSheet() {
  return (
    <details open className="group space-y-2" data-testid="house-cheat-sheet">
      <summary className="section-title cursor-pointer select-none list-none [&::-webkit-details-marker]:hidden">
        <span className="mr-2 inline-block text-indigo-600 transition-transform group-open:rotate-90 dark:text-indigo-300" aria-hidden>
          &#9656;
        </span>
        Quick cheat sheet: all 16 houses at a glance
        <span className="ml-2 text-xs font-normal text-black/50 dark:text-white/50 group-open:hidden">(tap to show)</span>
        <span className="ml-2 hidden text-xs font-normal text-black/50 dark:text-white/50 group-open:inline">(tap to hide)</span>
      </summary>
      <p className="mt-2 max-w-prose text-sm text-black/60 dark:text-white/60">
        Houses 1-12 are the areas of life. Houses 13-16 are witness houses: they confirm the others instead of answering a topic of their own.
      </p>
      <div className="overflow-x-auto rounded-xl ring-1 ring-black/5 dark:ring-white/10">
        <table className="w-full min-w-[44rem] text-left text-sm">
          <thead className="bg-indigo-50/80 text-xs uppercase tracking-wide text-indigo-900 dark:bg-indigo-400/10 dark:text-indigo-100">
            <tr>
              <th className="px-3 py-2">House</th>
              <th className="px-3 py-2">Figure</th>
              <th className="px-3 py-2">What it covers</th>
              <th className="px-3 py-2">Body part</th>
              <th className="px-3 py-2">Planet</th>
              <th className="px-3 py-2">Confirmed by</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-black/5 dark:divide-white/10">
            {ROWS.map((r) => (
              <tr key={r[0]} className={Number(r[0]) > 12 ? "bg-emerald-50/50 dark:bg-emerald-400/5" : ""}>
                <td className="px-3 py-2 font-semibold">{r[0]}</td>
                <td className="px-3 py-2">{r[1].replace(/\s*\(.*\)/, "")}</td>
                <td className="px-3 py-2">{r[5]}</td>
                <td className="px-3 py-2">{r[6]}</td>
                <td className="px-3 py-2">{r[4]}</td>
                <td className="px-3 py-2">{r[7]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </details>
  );
}
