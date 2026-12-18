"use client";
import { useMemo, useState } from "react";
import { scenarioSetupToQuestion, searchQuestions, setupForTopic, type QuestionSetup } from "@/lib/question-search";
import { NOTES_SCENARIOS } from "@/lib/data/notes-scenarios";
import { SANGRAHA_QUESTIONS } from "@/lib/data/sangraha-questions";

/**
 * "Find my question": pick one of the 31 Sangraha topics, or search the notes' 800 standardized questions and
 * 102 scenarios. Choosing one pre-fills house, type, method and (for multi-house scenarios) the formula.
 */
export default function QuestionFinder({ onPick }: { onPick: (setup: QuestionSetup) => void }) {
  const [query, setQuery] = useState("");
  const hits = useMemo(() => searchQuestions(query), [query]);
  const [browseOpen, setBrowseOpen] = useState(false);
  const [browseHouse, setBrowseHouse] = useState<number | null>(null);
  const scenarios = useMemo(
    () => NOTES_SCENARIOS.map((sc, i) => ({ sc, i })).filter(({ sc }) => browseHouse === null || sc.house === browseHouse),
    [browseHouse]
  );
  return (
    <div className="space-y-3 rounded-lg border border-black/10 p-3 dark:border-white/10">
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">
          Question topic (31 classic questions)
        </label>
        <select
          defaultValue=""
          onChange={(e) => {
            const s = e.target.value ? setupForTopic(Number(e.target.value)) : null;
            if (s) onPick(s);
            else if (e.target.value) {
              // Topic 1 (silent question) has no Yes/No form.
              onPick({ label: "Silent question", house: 1, type: "AGAM", method: "DIRECT", formulaHouses: null, topicNo: 1, questionKey: null, scenarioIndex: null, source: "Sangraha question 1" });
            }
          }}
          className="mt-1 w-full rounded-lg border border-black/15 bg-transparent px-2 py-1.5 text-sm dark:border-white/15"
        >
          <option value="">Choose a topic...</option>
          {SANGRAHA_QUESTIONS.map((q) => (
            <option key={q.no} value={q.no}>
              {q.no}. {q.topic}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label className="block text-xs font-semibold uppercase tracking-wide text-indigo-700/80 dark:text-indigo-300/80">
          Or search 800 questions and 102 scenarios
        </label>
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="e.g. job abroad, loan, court case, house purchase"
          className="mt-1 w-full rounded-lg border border-black/15 bg-transparent px-2 py-1.5 text-sm dark:border-white/15"
        />
        {query.trim() && (
          <div className="mt-2 space-y-1.5">
            {hits.length === 0 ? (
              <p className="text-xs text-black/45 dark:text-white/45">No question matched all of those words.</p>
            ) : (
              hits.map((h, i) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => onPick(h.setup)}
                  className="block w-full rounded-lg border border-black/10 p-2 text-left text-sm hover:border-[#4f46e5]/40 dark:border-white/10 dark:hover:border-[#a5b4fc]/40"
                >
                  <span className="font-medium">{h.setup.label}</span>
                  <span className="mt-0.5 block text-xs text-black/50 dark:text-white/50">
                    House {h.setup.house}
                    {h.setup.formulaHouses ? ` -- formula ${h.setup.formulaHouses.map((x) => `H${x}`).join(" + ")}` : ""}
                    {" -- "}
                    {h.setup.method === "DIRECT" ? "Direct" : "+ House 1"} -- {h.setup.type === "AGAM" ? "Agam" : "Nirgam"}
                    {" -- "}
                    {h.setup.source}
                  </span>
                  <span className="mt-0.5 block text-xs text-black/40 dark:text-white/40">{h.subtitle}</span>
                </button>
              ))
            )}
          </div>
        )}
      </div>
      <div>
        <button
          type="button"
          onClick={() => setBrowseOpen((v) => !v)}
          className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-indigo-100 transition hover:bg-indigo-100 dark:bg-indigo-400/10 dark:text-indigo-200 dark:ring-indigo-400/20"
        >
          {browseOpen ? "Hide scenario table" : "Browse the 102 scenarios (multi-house formulas)"}
        </button>
        {browseOpen && (
          <div className="mt-2 space-y-2">
            <select
              value={browseHouse ?? ""}
              onChange={(e) => setBrowseHouse(e.target.value ? Number(e.target.value) : null)}
              className="rounded-lg border border-black/15 bg-transparent px-2 py-1 text-sm dark:border-white/15"
            >
              <option value="">All primary houses</option>
              {Array.from({ length: 16 }, (_, i) => i + 1).map((h) => (
                <option key={h} value={h}>
                  House {h}
                </option>
              ))}
            </select>
            <div className="max-h-72 space-y-1.5 overflow-y-auto">
              {scenarios.map(({ sc, i }) => (
                <button
                  key={i}
                  type="button"
                  onClick={() => onPick(scenarioSetupToQuestion(i))}
                  className="block w-full rounded-lg border border-black/10 p-2 text-left text-sm hover:border-[#4f46e5]/40 dark:border-white/10 dark:hover:border-[#a5b4fc]/40"
                >
                  <span className="font-medium">
                    House {sc.house}: {sc.scenario}
                  </span>
                  <span className="mt-0.5 block text-xs text-black/50 dark:text-white/50">
                    Rule: {sc.rule} -- Witness: {sc.witness} -- Final: {sc.final}
                  </span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
