"use client";
import { useEffect, useState } from "react";
import { castingDayNotice, type CastingDayNotice } from "@/lib/casting-day";

/** Notes 1.1.2 boundary 5, shown as a message only (owner ruling 2026-12-18: never block). */
export default function CastingDayMessage() {
  const [n, setN] = useState<CastingDayNotice | null>(null);
  useEffect(() => {
    const update = () => setN(castingDayNotice(new Date()));
    update();
    const t = setInterval(update, 10 * 60 * 1000);
    return () => clearInterval(t);
  }, []);
  if (!n || n.messages.length === 0) return null;
  return (
    <div className="rounded-xl bg-amber-50 px-4 py-3 text-sm text-amber-900 ring-1 ring-amber-200 dark:bg-amber-400/10 dark:text-amber-100 dark:ring-amber-400/20" data-testid="casting-day-message">
      {n.messages.map((m, i) => (
        <p key={i}>{m}</p>
      ))}
      <p className="mt-1 text-xs text-amber-800/80 dark:text-amber-200/80">This is a reminder only; you can still cast and calculate. (Notes 1.1.2, boundary 5; lunar day worked out for this moment.)</p>
    </div>
  );
}
