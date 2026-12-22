"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const LINKS = [
  { href: "/", label: "Home" },
  { href: "/new-prediction", label: "Ask a Question" },
  { href: "/quick-methods", label: "Quick Answers" },
  { href: "/houses", label: "Life Areas" },
  { href: "/guide", label: "Learn & Reference", also: ["/reference"] },
];

/** Brand mark: a Ramal figure (Lahyan, 0 - - -) inside a gradient tile. */
export function BrandMark({ size = 36 }: { size?: number }) {
  return (
    <span
      aria-hidden
      className="inline-flex items-center justify-center rounded-xl bg-gradient-to-br from-amber-300 via-orange-400 to-rose-500 shadow-md shadow-orange-500/30"
      style={{ width: size, height: size }}
    >
      <span className="flex flex-col items-center gap-[3px]">
        <span className="h-[5px] w-[5px] rounded-full bg-white" />
        <span className="h-[2px] w-[14px] rounded bg-white" />
        <span className="h-[2px] w-[14px] rounded bg-white" />
        <span className="h-[2px] w-[14px] rounded bg-white" />
      </span>
    </span>
  );
}

export default function Navbar() {
  const pathname = usePathname();
  const [dark, setDark] = useState(false);
  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);
  function toggleDark() {
    const next = !dark;
    setDark(next);
    document.documentElement.classList.toggle("dark", next);
    window.localStorage.setItem("ramal.theme", next ? "dark" : "light");
  }
  return (
    <header className="z-30 [@media(min-width:640px)_and_(min-height:600px)]:sticky [@media(min-width:640px)_and_(min-height:600px)]:top-0 bg-gradient-to-r from-indigo-700 via-violet-700 to-fuchsia-700 text-white shadow-lg shadow-indigo-900/20 print:hidden">
      <nav className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-6 [@media(max-height:599px)]:gap-1 [@media(max-height:599px)]:py-1.5">
        <Link href="/" className="flex items-center gap-3">
          <span className="flex [@media(max-height:599px)]:hidden">
            <BrandMark size={52} />
          </span>
          <span className="leading-tight">
            <span className="block font-display text-2xl font-semibold tracking-tight [@media(max-height:599px)]:text-base">Ramal Astrology</span>
            <span className="block text-xs uppercase tracking-[0.18em] text-white/70 [@media(max-height:599px)]:hidden">Prashna Kundali</span>
          </span>
        </Link>
        <div className="flex w-full flex-wrap items-center gap-1.5 text-base sm:w-auto">
          {LINKS.map((l) => {
            const active = l.href === "/" ? pathname === "/" : [l.href, ...(("also" in l && l.also) || [])].some((h) => pathname?.startsWith(h));
            return (
              <Link
                key={l.href}
                href={l.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3.5 py-2.5 font-medium transition sm:px-5 [@media(max-height:599px)]:px-2.5 [@media(max-height:599px)]:py-1 [@media(max-height:599px)]:text-sm ${
                  active ? "bg-white text-indigo-700 shadow" : "text-white/85 hover:bg-white/15 hover:text-white"
                }`}
              >
                {l.label}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={toggleDark}
            aria-label="Toggle dark mode"
            className="ml-auto rounded-full border border-white/30 sm:ml-2 px-4 py-2 [@media(max-height:599px)]:px-2.5 [@media(max-height:599px)]:py-0.5 text-sm font-semibold uppercase tracking-wide text-white/90 transition hover:bg-white/15"
          >
            {dark ? "Light" : "Dark"}
          </button>
        </div>
      </nav>
    </header>
  );
}
