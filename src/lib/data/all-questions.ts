// The 800 notes questions plus the clearly labelled additions (extra-questions.ts). UI code reads this list.
import { NOTES_QUESTIONS } from "@/lib/data/notes-questions";
import { EXTRA_QUESTIONS } from "@/lib/data/extra-questions";
import type { NotesQuestion } from "@/lib/types/notes";
export const ALL_QUESTIONS: NotesQuestion[] = [...NOTES_QUESTIONS, ...EXTRA_QUESTIONS];
