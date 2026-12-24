"use client";

import { useState } from "react";
import { createPortal } from "react-dom";
import HouseSheet from "@/components/HouseSheet";
import { HOUSE_RECALL } from "@/lib/data/cheat-sheet-recall";
import { CARD_STORIES } from "@/lib/data/house-stories";

const keyWords = (line: string) => line.split("*").filter((_, i) => i % 2).join(", ");

function Sheet({ words }: { words: Record<number, string> }) {
  return (
    <table className="w-full border-collapse text-left text-xs">
      <thead>
        <tr>
          {["", "House", "Hook", "My word", "Key words", "Body"].map((h) => (
            <th key={h} className="border border-neutral-400 px-2 py-1">{h}</th>
          ))}
        </tr>
      </thead>
      <tbody>
        {HOUSE_RECALL.map((r) => (
          <tr key={r.house}>
            <td className="border border-neutral-400 px-2 py-1 text-lg">{CARD_STORIES[r.house - 1].picture}</td>
            <td className="border border-neutral-400 px-2 py-1 font-bold">{r.house}</td>
            <td className="border border-neutral-400 px-2 py-1 font-semibold">{r.hook}</td>
            <td className="border border-neutral-400 px-2 py-1">{words[r.house] ?? ""}</td>
            <td className="border border-neutral-400 px-2 py-1">{keyWords(CARD_STORIES[r.house - 1].line)}</td>
            <td className="border border-neutral-400 px-2 py-1">{r.body}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/** A one-page summary: shown on screen, and printed on its own (see the print rules in globals.css). */
export default function PrintSheet({ words }: { words: Record<number, string> }) {
  const [perHouse, setPerHouse] = useState(false);
  const toggle = (
    <button type="button" className="btn-secondary" onClick={() => setPerHouse((v) => !v)}>
      {perHouse ? "Back to the one-page summary" : "One page per house"}
    </button>
  );
  if (perHouse)
    return (
      <div className="space-y-3">
        {toggle}
        <HouseSheet houses={HOUSE_RECALL.map((r) => r.house)} />
      </div>
    );
  return (
    <div className="space-y-3" data-testid="print-sheet">
      <button type="button" className="btn-primary" onClick={() => window.print()}>
        Print this sheet
      </button>{" "}
      {toggle}
      <div className="overflow-x-auto">
        <Sheet words={words} />
      </div>
      {/* Only ever rendered after a click, so document is there. */}
      {typeof document !== "undefined" &&
        createPortal(
          <div data-print-sheet className="hidden print:block">
            <p className="mb-2 text-sm font-bold">Ramal: the 16 houses</p>
            <Sheet words={words} />
          </div>,
          document.body,
        )}
    </div>
  );
}
