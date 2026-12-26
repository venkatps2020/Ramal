"use client";

import { useState } from "react";
import FollowUpPanel from "@/components/FollowUpPanel";
import QuestionPicker from "@/components/QuestionPicker";
import RuleCard from "@/components/RuleCard";
import FollowUpAnswer, { TypeToggle } from "@/components/FollowUpAnswer";
import { bookRule } from "@/lib/book-questions";
import { FOLLOW_UPS } from "@/lib/data/follow-ups";
import { HOUSE_THEME, INDEX } from "@/lib/question-index";
import type { QuestionSetup } from "@/lib/question-search";
import type { AgamNirgam, PredictionResult } from "@/lib/types";

interface Added {
  id: number;
  text: string;
  setup: Pick<QuestionSetup, "house" | "method" | "formulaHouses" | "type" | "questionKey">;
}

/** The full question behind a picked entry; its short title when there is no longer wording. */
function wordingOf(setup: QuestionSetup): string {
  const e = INDEX.find((x) => (setup.questionKey ? x.id === `q${setup.questionKey}` : false));
  return e ? e.detail.replace(/\s*\[.*?\]/g, "") : setup.label;
}

/** Any number of follow-up questions on the same four figures: the suggested one, then the person's own choices. */
export default function FollowUps({ first, questionKey, gender }: { first: PredictionResult; questionKey: string | null; gender: "FEMALE" | "MALE" | null }) {
  const [items, setItems] = useState<Added[]>([]);
  const [nextId, setNextId] = useState(1);
  const [mode, setMode] = useState<"closed" | "pick" | "own">("closed");
  const [text, setText] = useState("");
  // Blank until chosen: a default house would answer a question it does not belong to.
  const [house, setHouse] = useState<number | null>(null);
  const [type, setType] = useState<AgamNirgam>("AGAM");
  if (first.status !== "YES" && first.status !== "NO") return null;
  const suggested = FOLLOW_UPS[questionKey ?? ""];

  function add(t: string, setup: Added["setup"]) {
    setItems((prev) => [...prev, { id: nextId, text: t, setup }]);
    setNextId((n) => n + 1);
    setMode("closed");
    setText("");
    setHouse(null);
  }

  return (
    <div className="space-y-3" data-testid="follow-ups">
      {suggested && <FollowUpPanel followUp={suggested} first={first} />}
      {items.map((item, i) => {
        const rule = bookRule(item.setup.questionKey);
        return (
          <FollowUpAnswer
            key={item.id}
            number={i + 1}
            text={item.text}
            first={first}
            setup={item.setup}
            body={rule && first.chart ? <RuleCard rule={rule} chart={first.chart} open initialGender={gender} /> : null}
            onRemove={() => setItems((prev) => prev.filter((x) => x.id !== item.id))}
          />
        );
      })}

      <div className="rounded-xl border border-dashed border-violet-300 p-4 print:hidden dark:border-violet-400/40">
        <div className="flex flex-wrap items-center gap-2">
          <span className="mr-1 text-sm font-semibold">Add a follow-up question</span>
          <button type="button" aria-pressed={mode === "pick"} onClick={() => setMode((m) => (m === "pick" ? "closed" : "pick"))} className="btn-secondary">
            Choose from the app
          </button>
          <button type="button" aria-pressed={mode === "own"} onClick={() => setMode((m) => (m === "own" ? "closed" : "own"))} className="btn-secondary">
            Type your own
          </button>
        </div>
        <p className="mt-1 text-xs text-black/55 dark:text-white/55">Answered from the same four figures.</p>
        {mode === "pick" && (
          <div className="mt-3">
            <QuestionPicker idPrefix="follow-" compact onPick={(s) => add(wordingOf(s), s)} />
          </div>
        )}
        {mode === "own" && (
          <form
            className="mt-3 space-y-3"
            onSubmit={(e) => {
              e.preventDefault();
              if (text.trim() && house) add(text.trim(), { house, type, method: "ADD_H1", formulaHouses: null, questionKey: null });
            }}
          >
            <label className="block text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">
              Your question
              <input value={text} onChange={(e) => setText(e.target.value)} placeholder="e.g. Will the company pay for my relocation?" className="mt-1 w-full rounded-xl border border-black/15 bg-white px-3 py-2 text-sm font-normal normal-case tracking-normal text-black dark:border-white/15 dark:bg-white/5 dark:text-white" />
            </label>
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">
                House it belongs to
                <select value={house ?? ""} onChange={(e) => setHouse(Number(e.target.value))} className="mt-1 w-full rounded-xl border border-black/15 bg-white px-3 py-2 text-sm font-normal normal-case tracking-normal text-black dark:border-white/15 dark:bg-white/5 dark:text-white">
                  <option value="" disabled>
                    Choose a house...
                  </option>
                  {Array.from({ length: 16 }, (_, i) => i + 1).map((h) => (
                    <option key={h} value={h}>
                      House {h}: {HOUSE_THEME[h]}
                    </option>
                  ))}
                </select>
              </label>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <TypeToggle value={type} onChange={setType} />
              <span className="text-xs text-black/55 dark:text-white/55">Agam: coming to you. Nirgam: leaving you.</span>
            </div>
            <button type="submit" disabled={!text.trim() || !house} className="btn-primary px-6 disabled:opacity-40">
              Get the answer
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
