"use client";
import { useEffect, useState } from "react";
import { FIGURES } from "@/lib/data/figures";
import CompareReadings from "@/components/CompareReadings";
import { deleteSaved, loadSaved, saveReading, type SavedReading } from "@/lib/saved-readings";

const figName = (id: number) => FIGURES.find((f) => f.id === id)?.sourceName ?? "?";
const fmt = (iso: string) => {
  const d = new Date(iso);
  return `${String(d.getDate()).padStart(2, "0")}/${String(d.getMonth() + 1).padStart(2, "0")}/${d.getFullYear()}`;
};

/** Save the current reading under a name, and reopen or delete saved ones. */
export default function SavedReadings({
  current,
  onOpen,
}: {
  /** The reading on screen, or null before Calculate. */
  current: Omit<SavedReading, "id" | "savedAt" | "name" | "note"> | null;
  onOpen: (r: SavedReading) => void;
}) {
  const [list, setList] = useState<SavedReading[]>([]);
  const [name, setName] = useState("");
  const [note, setNote] = useState("");
  const [justSaved, setJustSaved] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => setList(loadSaved()), []);

  function save() {
    if (!current) return;
    setList(saveReading({ ...current, name, note }));
    setName("");
    setNote("");
    setJustSaved(true);
    setOpen(true);
    setTimeout(() => setJustSaved(false), 2500);
  }
  function remove(r: SavedReading) {
    if (window.confirm(`Delete the saved reading "${r.name}"?`)) setList(deleteSaved(r.id));
  }

  return (
    <section id="saved-readings" className="scroll-mt-20 space-y-3 print:hidden" data-testid="saved-readings">
      {current && (
        <div className="rounded-2xl bg-white p-4 ring-1 ring-black/10 dark:bg-white/[0.03] dark:ring-white/10">
          <p className="text-sm font-semibold">Keep this reading</p>
          <p className="text-xs text-black/55 dark:text-white/55">Give it a name, such as the person and the question, to find it again later.</p>
          <div className="mt-2 flex flex-wrap gap-2">
            <input
              aria-label="Reading name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Rahul, job offer"
              className="min-w-[12rem] flex-1 rounded-lg border border-black/15 bg-transparent px-3 py-1.5 text-sm dark:border-white/15"
            />
            <input
              aria-label="Note"
              value={note}
              onChange={(e) => setNote(e.target.value)}
              placeholder="Note (optional)"
              className="min-w-[12rem] flex-1 rounded-lg border border-black/15 bg-transparent px-3 py-1.5 text-sm dark:border-white/15"
            />
            <button type="button" onClick={save} className="btn-primary px-5 py-1.5">
              Save reading
            </button>
          </div>
          {justSaved && <p className="mt-2 text-xs font-semibold text-emerald-700 dark:text-emerald-300">Saved.</p>}
        </div>
      )}
      <div className="rounded-2xl bg-white p-4 ring-1 ring-black/10 dark:bg-white/[0.03] dark:ring-white/10">
        <button type="button" aria-expanded={open} onClick={() => setOpen((v) => !v)} className="flex w-full items-center justify-between text-left">
          <span className="text-sm font-semibold">Saved readings ({list.length})</span>
          <span className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">{open ? "Hide" : "Show"}</span>
        </button>
        {open && (
          <ul className="mt-3 space-y-2">
            {list.length === 0 && <li className="text-sm text-black/55 dark:text-white/55">Nothing saved yet. Calculate a reading, then press Save reading.</li>}
            {list.map((r) => (
              <li key={r.id} className="rounded-xl p-3 ring-1 ring-black/10 dark:ring-white/10">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-sm font-semibold">
                    {r.name} <span className="font-normal text-black/50 dark:text-white/50">&middot; {r.answer} &middot; {fmt(r.savedAt)}</span>
                  </p>
                  <span className="flex gap-2">
                    <button type="button" onClick={() => onOpen(r)} className="btn-secondary">
                      Open
                    </button>
                    <button type="button" onClick={() => remove(r)} className="btn-secondary">
                      Delete
                    </button>
                  </span>
                </div>
                <p className="mt-0.5 text-xs text-black/60 dark:text-white/60">
                  {[...r.figureIds].reverse().map(figName).join(", ")} &middot; House {r.questionHouse}
                  {r.questionLabel ? ` · ${r.questionLabel}` : ""}
                </p>
                {r.note && <p className="mt-0.5 text-xs italic text-black/55 dark:text-white/55">{r.note}</p>}
              </li>
            ))}
          </ul>
        )}
      </div>
      {open && <CompareReadings list={list} />}
    </section>
  );
}
