// The 800 notes questions plus the clearly labelled additions (extra-questions.ts).
// ALL_QUESTIONS_FULL keeps everything (use it to look a question up by key); ALL_QUESTIONS leaves out the questions
// listed in duplicate-questions.ts and is what lists, search and the index show.
import { NOTES_QUESTIONS } from "@/lib/data/notes-questions";
import { EXTRA_QUESTIONS } from "@/lib/data/extra-questions";
import { DUPLICATE_OF } from "@/lib/data/duplicate-questions";
import type { NotesQuestion } from "@/lib/types/notes";
export const ALL_QUESTIONS_FULL: NotesQuestion[] = [...NOTES_QUESTIONS, ...EXTRA_QUESTIONS];
export const ALL_QUESTIONS: NotesQuestion[] = ALL_QUESTIONS_FULL.filter((q) => !DUPLICATE_OF[`${q.house}.${q.no}`]);
export const HIDDEN_DUPLICATES: NotesQuestion[] = ALL_QUESTIONS_FULL.filter((q) => DUPLICATE_OF[`${q.house}.${q.no}`]);
