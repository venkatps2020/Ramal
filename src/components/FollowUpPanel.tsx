"use client";

import { useState } from "react";
import FollowUpAnswer from "@/components/FollowUpAnswer";
import RuleCard from "@/components/RuleCard";
import { bookRule } from "@/lib/book-questions";
import type { FollowUp } from "@/lib/data/follow-ups";
import type { PredictionResult } from "@/lib/types";

/** The second part of a two-part question, offered according to the answer to the first. */
export default function FollowUpPanel({ followUp, first }: { followUp: FollowUp; first: PredictionResult }) {
  const [asked, setAsked] = useState(false);
  const offered = (first.status === "YES" || first.status === "NO") && (followUp.when === "ALWAYS" || followUp.when === first.status);
  if (!offered) return null;
  const rule = followUp.book ? bookRule(`book:${followUp.book}`) : null;
  if (asked)
    return (
      <FollowUpAnswer
        text={followUp.follow}
        first={first}
        kind={followUp.answer}
        body={rule && first.chart ? <RuleCard rule={rule} chart={first.chart} open /> : null}
        setup={{ house: followUp.house, type: followUp.followType, method: followUp.direct ? "DIRECT" : "ADD_H1", formulaHouses: null }}
      />
    );
  return (
    <div className="rounded-xl p-4 ring-1 ring-violet-300 dark:ring-violet-400/40" data-testid="follow-up">
      <h3 className="text-xs font-semibold uppercase tracking-wide text-violet-800 dark:text-violet-200">Suggested follow-up question</h3>
      <p className="mt-1 text-base font-semibold">{followUp.follow}</p>
      <button type="button" onClick={() => setAsked(true)} className="btn-secondary mt-2 print:hidden">
        Answer the follow-up
      </button>
    </div>
  );
}
