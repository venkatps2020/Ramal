import { PLAIN_TERMS } from "@/lib/data/plain-terms";

/** A Ramal word with its plain-English meaning in a tooltip (hover, focus or tap). */
export default function Term({ name, children }: { name: string; children?: React.ReactNode }) {
  const meaning = PLAIN_TERMS[name];
  if (!meaning) return <>{children ?? name}</>;
  return (
    <span className="group relative inline-block" data-no-term>
      <span tabIndex={0} className="cursor-help underline decoration-dotted decoration-indigo-400 underline-offset-2 outline-none focus-visible:ring-2 focus-visible:ring-indigo-400" aria-describedby={`term-${name.replace(/\s+/g, "-")}`}>
        {children ?? name}
      </span>
      <span
        role="tooltip"
        id={`term-${name.replace(/\s+/g, "-")}`}
        className="pointer-events-none invisible absolute left-0 top-full z-40 mt-1 w-64 rounded-lg bg-slate-900 px-3 py-2 text-left text-xs font-normal normal-case leading-snug tracking-normal text-white opacity-0 shadow-xl transition group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100 print:hidden"
      >
        {meaning}
      </span>
    </span>
  );
}
