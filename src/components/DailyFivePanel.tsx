"use client";

import { useState } from "react";
import PairsQuizPanel from "@/components/PairsQuizPanel";
import { currentStreak, finishDay, DAILY_KEY, type Streak } from "@/lib/study";
import { load, save } from "@/lib/study-store";

export default function DailyFivePanel() {
  const [streak, setStreak] = useState(() => load<Streak>(DAILY_KEY));
  const { streak: days, doneToday } = currentStreak(streak, new Date());
  const finished = () => {
    const next = finishDay(load<Streak>(DAILY_KEY), new Date());
    save(DAILY_KEY, next);
    setStreak(next);
  };
  return (
    <div className="space-y-3" data-testid="daily-five">
      <p className="text-sm font-semibold" role="status">
        {doneToday ? "Today's five are done." : "Five questions for today."} Streak: {days} {days === 1 ? "day" : "days"}.
      </p>
      <PairsQuizPanel count={5} onDone={finished} />
    </div>
  );
}
