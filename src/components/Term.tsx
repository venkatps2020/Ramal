"use client";
import { useEffect, useRef, useState } from "react";
import { PLAIN_TERMS } from "@/lib/data/plain-terms";

/**
 * A Ramal word with its plain-English meaning in a tooltip. Shows only while hovering, or for a few seconds after a
 * click/tap/keyboard focus; it never lingers: it closes on mouse-leave, blur, Escape, a click elsewhere or after 4s.
 */
export default function Term({ name, children }: { name: string; children?: React.ReactNode }) {
  const meaning = PLAIN_TERMS[name];
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const ref = useRef<HTMLSpanElement>(null);

  function clear() {
    if (timer.current) clearTimeout(timer.current);
    timer.current = null;
  }
  function close() {
    clear();
    setOpen(false);
  }
  function pin() {
    clear();
    setOpen(true);
    timer.current = setTimeout(close, 4000);
  }
  useEffect(() => {
    if (!open) return;
    const away = (e: Event) => {
      if (!ref.current?.contains(e.target as Node)) close();
    };
    const esc = (e: KeyboardEvent) => e.key === "Escape" && close();
    document.addEventListener("pointerdown", away);
    document.addEventListener("keydown", esc);
    window.addEventListener("scroll", close, true);
    return () => {
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("keydown", esc);
      window.removeEventListener("scroll", close, true);
    };
  }, [open]);
  useEffect(() => clear, []);

  if (!meaning) return <>{children ?? name}</>;
  const id = `term-${name.replace(/\s+/g, "-")}`;
  return (
    <span
      ref={ref}
      className="relative inline-block"
      data-no-term
      onMouseEnter={() => {
        clear();
        setOpen(true);
      }}
      onMouseLeave={(e) => {
        close();
        (e.currentTarget.firstElementChild as HTMLElement | null)?.blur();
      }}
    >
      <span
        tabIndex={0}
        onClick={pin}
        onFocus={pin}
        onBlur={close}
        className="cursor-help underline decoration-dotted decoration-indigo-400 underline-offset-2 outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
        aria-describedby={id}
      >
        {children ?? name}
      </span>
      <span
        role="tooltip"
        id={id}
        className={`pointer-events-none absolute left-0 top-full z-40 mt-1 w-64 rounded-lg bg-slate-900 px-3 py-2 text-left text-xs font-normal normal-case leading-snug tracking-normal text-white shadow-xl transition print:hidden ${
          open ? "visible opacity-100" : "invisible opacity-0"
        }`}
      >
        {meaning}
      </span>
    </span>
  );
}
