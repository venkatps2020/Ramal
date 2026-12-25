"use client";

import { useState } from "react";
import { MIX_SECTIONS, type MixGroup } from "@/lib/data/confusing-pairs";

/** How to decide within one group, and its items. */
export function MixGroupBody({ group }: { group: MixGroup }) {
  return (
    <>
      <p className="mt-1 text-sm">{group.how}</p>
      <ul className="mt-2 space-y-2 text-sm">
        {group.items.map((i) => (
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
    </>
  );
}

/** One group, closed until tapped. */
export function MixGroupCard({ group, open }: { group: MixGroup; open?: boolean }) {
  return (
    <details open={open} className="rounded-xl p-3 ring-1 ring-black/10 dark:ring-white/15">
      <summary className="cursor-pointer">
        <span className="text-base font-semibold">{group.name}</span>
        <span className="block text-sm font-medium text-amber-700 dark:text-amber-300">{group.tip}</span>
      </summary>
      <MixGroupBody group={group} />
    </details>
  );
}

const textOf = (g: MixGroup) => [g.name, g.tip, g.how, ...g.items.flatMap((i) => [i.text, i.detail, i.example])].join(" ").toLowerCase();

/** Look-alike topics side by side, each with its house. */
export default function DontMixUp() {
  const [query, setQuery] = useState("");
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean);
  const sections = MIX_SECTIONS.map((s) => ({ ...s, groups: s.groups.filter((g) => terms.every((t) => textOf(g).includes(t))) })).filter((s) => s.groups.length > 0);
  const shown = sections.flatMap((s) => s.groups);
  return (
    <div className="space-y-3" data-testid="dont-mix-up">
      <p className="text-sm text-black/70 dark:text-white/70">
        Each group holds matters that sound alike. Tap a group to see how to decide. The samples are study aids, not book text.
      </p>
      <input
        type="search"
        aria-label="Search the groups"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search, e.g. marriage, loan, father"
        className="w-full max-w-md rounded-lg border border-black/15 bg-transparent px-3 py-2 text-sm dark:border-white/15"
      />
      {terms.length > 0 && (
        <p className="text-sm text-black/60 dark:text-white/60" role="status">
          {shown.length === 0 ? "No group has that word. Try a shorter or simpler word." : `${shown.length} group(s) match.`}
        </p>
      )}
      {sections.map((s) => (
        <section key={s.heading} className="space-y-2">
          <h3 className="border-b border-black/10 pb-1 text-base font-bold text-indigo-700 dark:border-white/15 dark:text-indigo-300">{s.heading}</h3>
          <div className="grid items-start gap-3 md:grid-cols-2">
            {s.groups.map((g) => (
              // Re-made when a search starts or ends, so that matches open and clearing closes them again.
              <MixGroupCard key={`${g.name}-${terms.length > 0}`} group={g} open={terms.length > 0 && shown.length <= 4} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
