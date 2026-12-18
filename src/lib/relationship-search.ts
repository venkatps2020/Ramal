// Search and filter over the notes' 124-relationship directory (section 3.3).
import { NOTES_RELATIONSHIPS } from "@/lib/data/notes-relationships";
import type { NotesRelationship } from "@/lib/types/notes";

/** Every query word (3+ letters, or a number) must appear in the relationship name, steps or target; optional target-house filter. */
export function searchRelationships(query: string, targetHouse: number | null = null): NotesRelationship[] {
  const words = query
    .toLowerCase()
    .split(/[^a-z0-9]+/)
    .filter((w) => w.length >= 3 || /^\d+$/.test(w));
  return NOTES_RELATIONSHIPS.filter((r) => {
    if (targetHouse !== null && r.targetHouse !== targetHouse) return false;
    const hay = `${r.relation} ${r.steps} ${r.targetNote}`.toLowerCase();
    return words.every((w) => hay.includes(w));
  });
}
