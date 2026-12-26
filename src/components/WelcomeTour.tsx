"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";

const SEEN_KEY = "ramal.welcomeSeen.v1";
const EVENT = "ramal:show-welcome";

const SLIDES = [
  { title: "Welcome to Ramal", text: "Ramal is an old method of answering a question from four figures. You think of a question, draw four figures, and the app works out a Yes or No and explains it in plain words. You do not need to know any astrology.", cta: null },
  { title: "1. Pick your question", text: "Type what you want to know, or browse by area of life: money, health, marriage, career and more. The app fills in the rest, so you can leave Advanced settings alone.", cta: null },
  { title: "2. Draw four figures", text: "While keeping your question calmly in mind, draw the four starting figures with cards, dice or numbers. In a hurry? Press Draw random and the app draws them for you.", cta: null },
  { title: "3. Read your answer", text: "Press Calculate. The answer is at the top in plain words. Underlined Ramal words explain themselves when you hover over or tap them, and every result has a button that shows exactly how it was worked out. You can save a reading and open it again later.", cta: { href: "/new-prediction", label: "Ask my first question" } },
];

/** One-time welcome, reopened from the footer. Never blocks: Escape, Skip or the backdrop closes it. */
export default function WelcomeTour() {
  const [open, setOpen] = useState(false);
  const [i, setI] = useState(0);
  const dialog = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      if (!window.localStorage.getItem(SEEN_KEY)) setOpen(true);
    } catch {
      /* storage blocked: skip the tour */
    }
    const show = () => {
      setI(0);
      setOpen(true);
    };
    window.addEventListener(EVENT, show);
    return () => window.removeEventListener(EVENT, show);
  }, []);

  useEffect(() => {
    if (!open) return;
    dialog.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  function close() {
    setOpen(false);
    try {
      window.localStorage.setItem(SEEN_KEY, "1");
    } catch {
      /* ignore */
    }
  }
  if (!open) return null;
  const s = SLIDES[i];
  const last = i === SLIDES.length - 1;
  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-4 print:hidden" onClick={close} data-testid="welcome-tour">
      <div
        ref={dialog}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="welcome-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl outline-none dark:bg-[#17172a]"
      >
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-indigo-600 dark:text-indigo-300">
          {i + 1} of {SLIDES.length}
        </p>
        <h2 id="welcome-title" className="mt-1 font-display text-2xl font-semibold">
          {s.title}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-black/75 dark:text-white/75">{s.text}</p>
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
          <button type="button" onClick={close} className="text-sm font-semibold text-black/55 hover:underline dark:text-white/55">
            Skip
          </button>
          <div className="flex gap-2">
            {i > 0 && (
              <button type="button" onClick={() => setI(i - 1)} className="btn-secondary">
                Back
              </button>
            )}
            {!last ? (
              <button type="button" onClick={() => setI(i + 1)} className="btn-primary px-5 py-2">
                Next
              </button>
            ) : (
              <Link href={s.cta!.href} onClick={close} className="btn-primary px-5 py-2">
                {s.cta!.label}
              </Link>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

/** Footer link that reopens the welcome. */
export function WelcomeLink() {
  return (
    <button type="button" onClick={() => window.dispatchEvent(new Event(EVENT))} className="underline hover:text-indigo-600 dark:hover:text-indigo-300">
      Show the welcome tour
    </button>
  );
}
