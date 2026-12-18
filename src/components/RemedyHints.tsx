import Link from "next/link";
import { remedyHints } from "@/lib/remedies";
import type { FigurePattern } from "@/lib/types";

/** After the answer: the planets behind the reading and a link to their remedies (notes chapter 4). Guidance only. */
export default function RemedyHints({ house, houseFigure, result }: { house: number; houseFigure: FigurePattern; result: FigurePattern }) {
  const hints = remedyHints(house, houseFigure, result);
  if (hints.length === 0) return null;
  return (
    <div className="rounded-2xl bg-emerald-50/70 p-4 ring-1 ring-emerald-100 dark:bg-emerald-400/10 dark:ring-emerald-400/20" data-testid="remedy-hints">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-emerald-800 dark:text-emerald-200">Remedies to consider (guidance, not part of the answer)</h3>
      <ul className="mt-2 space-y-2">
        {hints.map((h) => (
          <li key={h.planet} className="flex flex-wrap items-start justify-between gap-3 rounded-xl bg-white p-3 ring-1 ring-black/5 dark:bg-white/[0.03] dark:ring-white/10">
            <div className="min-w-0 flex-1">
              <p className="text-sm font-semibold">{h.planet}</p>
              <p className="text-xs text-black/55 dark:text-white/55">{h.why}.</p>
              <p className="mt-1 text-sm text-black/75 dark:text-white/75">{h.helps}</p>
              {h.houseNote && <p className="mt-1 text-sm font-medium text-amber-800 dark:text-amber-200">For House {house}: {h.houseNote.replace(/^House \d+[^:]*:\s*/, "")}</p>}
            </div>
            <Link href={`/guide?tab=remedies&planet=${h.planet}`} className="btn-secondary shrink-0">
              {h.planet} remedies
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
