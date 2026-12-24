import ListenButton from "@/components/ListenButton";
import Underlined from "@/components/Underlined";
import { STORIES } from "@/lib/data/house-stories";

export default function MemoryStories() {
  return (
    <div className="space-y-3" data-testid="memory-stories">
      {STORIES.map((s, i) => (
        <details key={s.title} open={i === 0} className="rounded-xl p-3 ring-1 ring-black/10 dark:ring-white/15">
          <summary className="cursor-pointer text-sm font-semibold">{s.title}</summary>
          <p className="mt-1 text-xs text-black/60 dark:text-white/60">{s.how}</p>
          <div className="mt-2">
            <ListenButton lines={s.scenes.map((c) => `${c.label}. ${c.about ?? ""} ${c.text} ${c.more ?? ""} ${c.parts?.map((x) => `${x.label}. ${x.text}`).join(" ") ?? ""}`.replaceAll("*", ""))} />
          </div>
          <ul className="mt-2 max-w-prose space-y-2 text-sm">
            {s.scenes.map((c) => (
              <li key={c.label} className="flex gap-3">
                <span className="text-2xl" aria-hidden>
                  {c.picture}
                </span>
                <span>
                  <span className="font-semibold text-indigo-700 dark:text-indigo-300">{c.label}.</span>{" "}
                  {c.about && <span className="mb-2 block italic text-black/70 dark:text-white/70">{c.about}</span>}
                  <Underlined text={c.text} />
                  {c.more && (
                    <span className="mt-2 block">
                      <Underlined text={c.more} />
                    </span>
                  )}
                  {c.parts?.map((x) => (
                    <span key={x.label} className="mt-2 block whitespace-pre-line">
                      <span className="block font-semibold">{x.label}</span>
                      <Underlined text={x.text} />
                    </span>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  );
}
