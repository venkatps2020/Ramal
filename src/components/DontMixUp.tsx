import { MIX_GROUPS } from "@/lib/data/confusing-pairs";

/** Look-alike topics side by side, each with its house. */
export default function DontMixUp() {
  return (
    <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3" data-testid="dont-mix-up">
      {MIX_GROUPS.map((g) => (
        <section key={g.name} className="rounded-xl p-3 ring-1 ring-black/10 dark:ring-white/15">
          <h3 className="text-sm font-semibold">{g.name}</h3>
          <p className="mt-1 text-xs font-medium text-amber-700 dark:text-amber-300">{g.tip}</p>
          <ul className="mt-2 space-y-1.5 text-sm">
            {g.items.map((i) => (
              <li key={i.text} className="flex items-start justify-between gap-3">
                <span>
                  {i.text}
                  {i.detail && <span className="block text-xs text-black/55 dark:text-white/55">{i.detail}</span>}
                </span>
                <span className="shrink-0 font-bold text-indigo-700 dark:text-indigo-300">{i.house}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  );
}
