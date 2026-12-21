"use client";
import { useEffect, useRef, useState } from "react";
import { AUTO_TERMS, PLAIN_TERMS } from "@/lib/data/plain-terms";

type Match = { start: number; end: number; key: string };
const SKIP = "script,style,textarea,input,select,option,[data-no-term],[role=tooltip],svg";

/** All Ramal words in one text node. */
export function findMatches(text: string): Match[] {
  const out: Match[] = [];
  for (const [re, key] of AUTO_TERMS) {
    const g = new RegExp(`\\b(?:${re.source})`, "gi");
    let m: RegExpExecArray | null;
    while ((m = g.exec(text))) out.push({ start: m.index, end: m.index + m[0].length, key });
  }
  out.sort((a, b) => a.start - b.start || b.end - a.end);
  const kept: Match[] = [];
  for (const m of out) if (!kept.length || m.start >= kept[kept.length - 1].end) kept.push(m);
  return kept;
}

/**
 * Word help on every screen without touching React's DOM: Ramal words are underlined with the CSS Custom Highlight API
 * and a floating tooltip shows the plain-English meaning on hover, focus-click or tap.
 */
export default function GlobalTermHelp() {
  const [tip, setTip] = useState<{ x: number; y: number; key: string } | null>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    const root = document.querySelector("main");
    if (!root) return;
    const hl = (globalThis as { CSS?: { highlights?: Map<string, unknown> } }).CSS?.highlights;
    const HighlightCtor = (globalThis as { Highlight?: new (...r: Range[]) => unknown }).Highlight;

    function scan() {
      if (!hl || !HighlightCtor || !root) return;
      const ranges: Range[] = [];
      const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
      for (let n = walker.nextNode(); n; n = walker.nextNode()) {
        const el = n.parentElement;
        if (!el || el.closest(SKIP)) continue;
        for (const m of findMatches(n.nodeValue ?? "")) {
          const r = document.createRange();
          r.setStart(n, m.start);
          r.setEnd(n, m.end);
          ranges.push(r);
        }
      }
      hl.set("ramal-term", new HighlightCtor(...ranges));
    }
    function schedule() {
      if (timer.current) clearTimeout(timer.current);
      timer.current = setTimeout(scan, 250);
    }
    scan();
    const mo = new MutationObserver(schedule);
    mo.observe(root, { childList: true, subtree: true, characterData: true });

    function termAt(x: number, y: number): { key: string; rect: DOMRect } | null {
      const doc = document as Document & { caretRangeFromPoint?: (x: number, y: number) => Range | null; caretPositionFromPoint?: (x: number, y: number) => { offsetNode: Node; offset: number } | null };
      let node: Node | null = null;
      let offset = 0;
      if (doc.caretRangeFromPoint) {
        const r = doc.caretRangeFromPoint(x, y);
        if (r) (node = r.startContainer), (offset = r.startOffset);
      } else if (doc.caretPositionFromPoint) {
        const p = doc.caretPositionFromPoint(x, y);
        if (p) (node = p.offsetNode), (offset = p.offset);
      }
      if (!node || node.nodeType !== Node.TEXT_NODE || !root?.contains(node)) return null;
      if (node.parentElement?.closest(SKIP)) return null;
      const text = node.nodeValue ?? "";
      const m = findMatches(text).find((k) => offset >= k.start && offset <= k.end);
      if (!m) return null;
      const r = document.createRange();
      r.setStart(node, m.start);
      r.setEnd(node, m.end);
      const rect = r.getBoundingClientRect();
      if (x < rect.left - 2 || x > rect.right + 2 || y < rect.top - 2 || y > rect.bottom + 2) return null;
      return { key: m.key, rect };
    }
    let hideTimer: ReturnType<typeof setTimeout> | null = null;
    function show(e: MouseEvent) {
      const t = termAt(e.clientX, e.clientY);
      if (hideTimer) clearTimeout(hideTimer);
      hideTimer = null;
      setTip(t ? { x: Math.min(t.rect.left, window.innerWidth - 280), y: t.rect.bottom + 6, key: t.key } : null);
      // A click/tap (no later mouse movement) must not leave the popup up: close it after a few seconds.
      if (t && e.type === "click") hideTimer = setTimeout(() => setTip(null), 4000);
    }
    const hide = () => {
      if (hideTimer) clearTimeout(hideTimer);
      setTip(null);
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && hide();
    document.addEventListener("keydown", esc);
    root.addEventListener("mousemove", show);
    root.addEventListener("click", show);
    root.addEventListener("mouseleave", hide);
    window.addEventListener("scroll", hide, true);
    return () => {
      mo.disconnect();
      root.removeEventListener("mousemove", show);
      root.removeEventListener("click", show);
      root.removeEventListener("mouseleave", hide);
      window.removeEventListener("scroll", hide, true);
      document.removeEventListener("keydown", esc);
      if (hideTimer) clearTimeout(hideTimer);
      hl?.delete("ramal-term");
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);

  if (!tip) return null;
  return (
    <div role="status" style={{ left: tip.x, top: tip.y }} className="pointer-events-none fixed z-50 w-64 rounded-lg bg-slate-900 px-3 py-2 text-xs leading-snug text-white shadow-xl print:hidden">
      <p className="font-semibold text-amber-200">{tip.key}</p>
      <p className="mt-0.5">{PLAIN_TERMS[tip.key]}</p>
    </div>
  );
}
