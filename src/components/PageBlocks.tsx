import type { PageBlock } from "@/lib/types/house-pages";

/** Paragraph text with "Label: rest" shown with the label in bold, as the notes print it. */
function Para({ text }: { text: string }) {
  const bullet = text.startsWith("•");
  const t = bullet ? text.replace(/^•\s*/, "") : text;
  if (bullet && t.length < 80) return <h4 className="mt-3 text-sm font-semibold text-indigo-700 dark:text-indigo-300">{t}</h4>;
  if (bullet) {
    const b = t.match(/^([^:]{3,70}):\s(.+)$/);
    return (
      <p className="relative pl-4 text-sm leading-relaxed text-black/75 before:absolute before:left-0 before:text-indigo-500 before:content-['•'] dark:text-white/75">
        {b ? (
          <>
            <span className="font-semibold text-black/85 dark:text-white/85">{b[1]}:</span> {b[2]}
          </>
        ) : (
          t
        )}
      </p>
    );
  }
  if (/^\d+\.\d+\.\d+\s/.test(t)) return <h3 className="mt-4 font-display text-base font-semibold text-black/85 dark:text-white/85">{t.replace(/^\d+\.\d+\.\d+\s+/, "")}</h3>;
  const m = t.match(/^([^:]{3,70}):\s(.+)$/);
  if (m) {
    return (
      <p className="text-sm leading-relaxed text-black/75 dark:text-white/75">
        <span className="font-semibold text-black/85 dark:text-white/85">{m[1]}:</span> {m[2]}
      </p>
    );
  }
  return <p className="text-sm leading-relaxed text-black/75 dark:text-white/75">{t}</p>;
}

function Cell({ text, head }: { text: string; head?: boolean }) {
  const lines = text.split("\n").filter(Boolean);
  return (
    <>
      {lines.map((l, i) => (
        <span key={i} className={`block ${head ? "" : i > 0 ? "mt-1" : ""}`}>
          {l}
        </span>
      ))}
    </>
  );
}

/** Renders paragraphs, callout boxes and tables extracted from the notes. */
export default function PageBlocks({ blocks }: { blocks: PageBlock[] }) {
  return (
    <div className="space-y-2">
      {blocks.map((b, i) => {
        if (b.kind === "p") return <Para key={i} text={b.text} />;
        if (b.kind === "box")
          return (
            <div key={i} className="space-y-1.5 rounded-xl border-l-4 border-amber-400 bg-amber-50/70 p-3 dark:bg-amber-400/10">
              {b.paras.map((p, j) => (
                <Para key={j} text={p} />
              ))}
            </div>
          );
        const [head, ...rows] = b.rows;
        const twoColAttrs = b.rows.every((r) => r.length === 2) && b.rows.length <= 6 && !/Attribute|Specification/.test(head.join(" "));
        if (twoColAttrs) {
          // Key-value grid (e.g. "Core Metadata"): every cell is "Label: value".
          return (
            <dl key={i} className="grid gap-2 sm:grid-cols-2">
              {b.rows.flat().map((c, j) => {
                const m = c.match(/^([^:]{2,60}):\s*([\s\S]*)$/);
                return (
                  <div key={j} className="rounded-lg bg-indigo-50/60 p-2.5 ring-1 ring-indigo-100 dark:bg-white/5 dark:ring-white/10">
                    {m ? (
                      <>
                        <dt className="text-[11px] font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">{m[1]}</dt>
                        <dd className="mt-0.5 text-sm text-black/80 dark:text-white/80">
                          <Cell text={m[2]} />
                        </dd>
                      </>
                    ) : (
                      <dd className="text-sm">
                        <Cell text={c} />
                      </dd>
                    )}
                  </div>
                );
              })}
            </dl>
          );
        }
        return (
          <div key={i} className="overflow-x-auto rounded-xl ring-1 ring-black/10 dark:ring-white/10">
            <table className="w-full min-w-[520px] text-left text-sm">
              <thead className="bg-gradient-to-r from-indigo-600 to-violet-600 text-white">
                <tr>
                  {head.map((h, j) => (
                    <th key={j} className="px-3 py-2 text-xs font-semibold">
                      <Cell text={h} head />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {rows.map((r, j) => (
                  <tr key={j} className="align-top odd:bg-white even:bg-indigo-50/40 dark:odd:bg-transparent dark:even:bg-white/[0.03]">
                    {r.map((c, k) => (
                      <td key={k} className={`whitespace-pre-line px-3 py-2 ${k === 0 ? "font-medium" : "text-black/75 dark:text-white/75"}`}>
                        <Cell text={c.replace(/([a-z])(Kharij|Dakhil|Munqalib|Sabit)/g, "$1 / $2")} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        );
      })}
    </div>
  );
}
