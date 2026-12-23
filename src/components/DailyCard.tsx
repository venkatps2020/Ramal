"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { currentStreak, DAILY_KEY, type Streak } from "@/lib/study";
import { load } from "@/lib/study-store";

/** The home page's reminder of the daily five. */
export default function DailyCard() {
  const [state, setState] = useState<{ streak: number; doneToday: boolean } | null>(null);
  useEffect(() => setState(currentStreak(load<Streak>(DAILY_KEY), new Date())), []);
  return (
    <Link href="/reference?tab=houses&study=daily" className="card block transition hover:shadow-md" data-testid="daily-card">
      <h2 className="font-semibold text-indigo-700 dark:text-indigo-300">Daily five: remember the houses</h2>
      <p className="mt-1 text-sm text-black/60 dark:text-white/60">
        {state?.doneToday ? "Done for today." : "Five quick questions, about a minute."}
        {state && state.streak > 0 && ` Streak: ${state.streak} ${state.streak === 1 ? "day" : "days"}.`}
      </p>
    </Link>
  );
}
