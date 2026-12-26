import Link from "next/link";
import { INDEX, HOUSE_THEME, KIND_LABEL } from "@/lib/question-index";
import type { AgamNirgam } from "@/lib/types";

/** The question chosen for this prediction, in plain words, with what it will be read on. */
export default function SelectedQuestion({
  label,
  questionKey,
  scenarioIndex,
  house,
  type,
  formulaHouses,
  onClear,
}: {
  label: string;
  questionKey: string | null;
  scenarioIndex: number | null;
  house: number;
  type: AgamNirgam;
  formulaHouses: number[] | null;
  onClear: () => void;
}) {
  const e = questionKey ? INDEX.find((x) => x.id === `q${questionKey}`) : scenarioIndex !== null ? INDEX.find((x) => x.id === `s${scenarioIndex}`) : undefined;
  return (
    <div className="rounded-2xl bg-gradient-to-r from-indigo-600 via-violet-600 to-fuchsia-600 p-[1.5px] shadow-md shadow-indigo-500/20">
      <div className="rounded-[calc(1rem-1px)] bg-white p-4 dark:bg-[#17172a]">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-indigo-600 dark:text-indigo-300">
              {e ? KIND_LABEL[e.kind] : "Question"} chosen
            </p>
            <p className="mt-0.5 text-base font-semibold">Selected: {label}{formulaHouses ? ` -- formula ${formulaHouses.map((h) => `H${h}`).join(" + ")}` : ""}</p>
            {e && <p className="mt-0.5 text-sm text-black/65 dark:text-white/65">{e.detail}</p>}
            <p className="mt-2 flex flex-wrap gap-1.5 text-xs font-semibold">
              <span className="rounded-full bg-indigo-100 px-2 py-0.5 text-indigo-800 dark:bg-indigo-400/20 dark:text-indigo-200">
                House {house}: {HOUSE_THEME[house]}
              </span>
              {e?.kind !== "BOOK" && e?.kind !== "CLASS" && <span className="rounded-full bg-black/5 px-2 py-0.5 dark:bg-white/10">{type === "AGAM" ? "Agam (incoming)" : "Nirgam (outgoing)"}</span>}
              {e?.guided && <span className="rounded-full bg-fuchsia-100 px-2 py-0.5 text-fuchsia-800 dark:bg-fuchsia-400/20 dark:text-fuchsia-200">Guided procedure after the answer</span>}
            </p>
          </div>
          <div className="flex shrink-0 flex-col gap-1.5">
            <button type="button" onClick={onClear} className="btn-secondary">
              Change question
            </button>
            <Link href={`/houses/${house}`} className="text-center text-xs font-semibold text-indigo-600 hover:underline dark:text-indigo-300">
              About House {house}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
