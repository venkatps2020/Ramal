import Link from "next/link";

/** Guide and Reference share one navbar entry; this switch moves between the two. */
export default function GuideReferenceSwitch({ current }: { current: "guide" | "reference" }) {
  const items = [
    { key: "guide", href: "/guide", label: "Beginner's guide & remedies" },
    { key: "reference", href: "/reference", label: "Look-up tables" },
  ] as const;
  return (
    <div className="inline-flex gap-1 rounded-full bg-white/70 p-1 shadow-sm ring-1 ring-black/5 dark:bg-white/5 dark:ring-white/10 print:hidden">
      {items.map((i) => (
        <Link
          key={i.key}
          href={i.href}
          aria-current={current === i.key ? "page" : undefined}
          className={`rounded-full px-4 py-1.5 text-sm font-semibold transition ${current === i.key ? "bg-gradient-to-r from-indigo-600 to-violet-600 text-white shadow" : "text-black/65 hover:bg-indigo-50 dark:text-white/65 dark:hover:bg-white/10"}`}
        >
          {i.label}
        </Link>
      ))}
    </div>
  );
}
