import { MIX_GROUPS } from "@/lib/data/confusing-pairs";

/** Look-alike topics side by side, each with its house. */
export default function DontMixUp() {
  return (
    <div className="space-y-3" data-testid="dont-mix-up">
      <p className="text-sm text-black/70 dark:text-white/70">
        Each group holds matters that sound alike. Read how to decide, then compare the sample questions. The samples are study aids, not book text.
      </p>
      <div className="grid gap-3 md:grid-cols-2">
        {MIX_GROUPS.map((g) => (
          <section key={g.name} className="rounded-xl p-3 ring-1 ring-black/10 dark:ring-white/15">
            <h3 className="text-base font-semibold">{g.name}</h3>
            <p className="mt-1 text-sm font-medium text-amber-700 dark:text-amber-300">{g.tip}</p>
            <p className="mt-1 text-sm">{g.how}</p>
            <ul className="mt-2 space-y-2 text-sm">
              {g.items.map((i) => (
                <li key={i.text} className="flex items-start justify-between gap-3 border-t border-black/5 pt-2 dark:border-white/10">
                  <span>
                    <span className="font-semibold">{i.text}</span>
                    <span className="block text-black/70 dark:text-white/70">{i.detail}</span>
                    <span className="block italic text-black/55 dark:text-white/55">Example: {i.example}</span>
                  </span>
                  <span className="shrink-0 whitespace-nowrap font-bold text-indigo-700 dark:text-indigo-300">House {i.house}</span>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
    </div>
  );
}
