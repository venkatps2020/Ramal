"use client";

import { createPortal } from "react-dom";
import Underlined from "@/components/Underlined";
import { HOUSE_RECALL } from "@/lib/data/cheat-sheet-recall";
import { CARD_STORIES } from "@/lib/data/house-stories";
import { SUMMARY_QUESTIONS } from "@/lib/data/summary-questions";

function Page({ house }: { house: number }) {
  const r = HOUSE_RECALL[house - 1];
  const story = CARD_STORIES[house - 1];
  const questions = SUMMARY_QUESTIONS.filter((q) => q.house === house);
  return (
    <article className="house-sheet space-y-2 text-[11px] leading-snug">
      <h3 className="text-base font-bold">
        House {house}: {r.hook} ({story.planet})
      </h3>
      <p className="font-semibold">{story.about}</p>
      <p>Body: {r.body}</p>
      <h4 className="font-bold">Topics</h4>
      <p>{[...r.topics, ...(r.more ?? [])].join(" \u00b7 ")}</p>
      {r.dontMix && <p>Don&apos;t mix up: {r.dontMix}</p>}
      {questions.length > 0 && (
        <>
          <h4 className="font-bold">Questions people ask</h4>
          <ul className="list-disc columns-2 gap-6 pl-4">
            {questions.map((q) => (
              <li key={q.text}>{q.text}</li>
            ))}
          </ul>
        </>
      )}
      <h4 className="font-bold">Story</h4>
      <p>
        <Underlined text={story.tale} />
      </p>
      {story.more && (
        <p>
          <Underlined text={story.more} />
        </p>
      )}
    </article>
  );
}

/** One page for each house given: previewed on screen, and printed on its own (print rules in globals.css). */
export default function HouseSheet({ houses }: { houses: number[] }) {
  const pages = houses.map((h) => <Page key={h} house={h} />);
  return (
    <div className="space-y-3" data-testid="house-sheet">
      <button type="button" className="btn-primary" onClick={() => window.print()}>
        {houses.length > 1 ? `Print all ${houses.length} pages` : "Print this page"}
      </button>
      <div className="max-h-96 space-y-6 overflow-y-auto rounded-xl p-3 ring-1 ring-black/10 dark:ring-white/15">{pages}</div>
      {/* Only ever rendered after a click, so document is there. */}
      {typeof document !== "undefined" &&
        createPortal(
          <div data-print-sheet className="hidden print:block">
            {pages}
          </div>,
          document.body,
        )}
    </div>
  );
}
