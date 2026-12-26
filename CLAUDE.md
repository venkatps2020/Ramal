# Ramal

Ramal (Arabic geomancy) prediction tool: cast four figures, ask a question, get a deterministic Yes/No with the full
working. Next.js App Router, TypeScript, Tailwind, Vitest. No backend or database: reference data ships as static
TypeScript modules; history lives in `localStorage`. Ships as `/Applications/Ramal.app` (Electron) and an iPad site.

**This file holds current rules only.** Design history, reasons and verification records are in `docs/history.md`;
search it by topic when needed rather than reading it all. Record new history there, and add a line here only for a
rule that future work must follow. Code comments that cite a CLAUDE.md section now mean that section in the history.

## Sources and authority

- `Ramal_Shastra_Notes_Final.docx` ("the notes") outranks `Ramal Calculation.xlsx` and other sources. If the notes
  contradict themselves, the reading another notes section corroborates wins.
- Later ruling (2026-12-21): "the Final book is authentic". It was applied to house elements (p. 316), figures
  (p. 97), Avdah cells, rules 7.2 and 10.3, Judgement item 15, and it wins over the Revision document.
- Education (2026-12-24): schooling, conduct and skill tests = House 3; stream, exam results, admission and
  post-graduation = 5; higher studies and professional degrees = 9. Keep questions and cheat sheet to this.
- Hiring and trusting staff (2026-12-25): the sources give both House 3 and House 6 (book pp. 30, 43, 333). Real
  questions accepts either; calculation rules are unchanged. Runaways and theft keep their own house.
- Book questions (owner, 2026-12-26): the 101 rules of book pp. 318-349 (`data/house-rules.ts`) follow the Final book
  exactly, with no gap-fills from the notes or Revision. In Ask a Question a book question (`book:house.no`) shows only
  the book's answer, never the general Yes/No beside it.
- Class teaching (2026-12-25 transcript) ranks below the book and notes. It lives in `data/class-notes.ts`, is labelled
  "From class" on screen and never changes a book answer. The House 2 business table follows the two photos
  (`PHOTO-2026-12-25-*.jpg`, beside the app folder) as printed.
- Do not invent rules or readings. Where no source covers a case, say so on screen.
- Owner rulings, gaps and derived rules: `docs/decisions-pending.md`. Keep it current; after editing it run
  `python3 scripts/extract-decisions.py`.
- Before changing data read `docs/notes-audit.md`, `docs/source-checks.md`, `docs/prastar-translation-check.md`.

## Generated files: do not hand-edit, re-run the script

| Script (`scripts/`) | Writes (`src/lib/data/`) |
|---|---|
| `extract-notes.py` | `timings.ts`, `notes-*.ts`, patches `figures.ts`, `scripts/data/notes-canonical.json`, `docs/notes-audit.md` |
| `extract-sangraha.py` | `prastar.ts`, `sangraha-questions.ts` (fixes go in `scripts/data/prastar-corrections.json`) |
| `extract-house-pages.py` | `house-pages.ts` |
| `extract-quick-methods.py` | `quick-methods.ts` |
| `extract-guide.py` | `practitioner-guide.ts` |
| `extract-decisions.py` | `decisions.ts` |

`glossary.ts`, `houses.ts` and `questions.ts` are generated from workbooks. `glossary-transliteration.ts` is matched
to `glossary.ts` by position.

## Rules for the app

- **English only on screen.** No Devanagari is rendered (guarded by `english-only.test.tsx`).
- No "Excel", "workbook" or cell references in user-facing text.
- Plain everyday wording on screen.
- House 4 = Father, House 10 = Mother (not the Vedic allocation).
- House 5 and witness houses 13-16 are read directly (House 1 is not added).
- `dhruvankRaw` is never shown or used until the owner supplies the decoding key.
- Judgement Library has 41 rules (item 42 removed by the owner). It stays inside the result block.
- Result display and exports use the `calculatedInputs` snapshot, never the live form state.
- Unborn-child readings carry `SEX_CAUTION`. Amavasya / Purnima / Tuesday casting is a message, never a block.
  Amavasya = #4 Jamaat, Purnima = #16 Tariq.
- A chart with four identical symbols in Place 1 or 15 is refused, with the Inqilab option.
- Short Timing's `E91` row range differs from `E90` on purpose (owner confirmed).
- Zero matching places in Timing (`noPlaceMatch`) shows the quick duration, not "0 days".
- "Timings table block" is only the block number, not a rank or duration.
- Sthir Kundali table: keep the "What each column means" list in step with the columns.
- Memory stories: underline (`*word*`) **only** words naming a topic or body part of that scene's house.
- Study aids (hooks, stories, quizzes, added questions) are not book text; added questions stay labelled.
- Every real question shows a comment about that question (`data/life-areas.ts`). Added questions must not contain
  "house" or otherwise give the answer away; after adding one, check which area's comment it gets.
- "Which house?" (`lib/house-finder.ts`) only matches words and must not claim to interpret. "Don't mix up" item
  texts stay unique (saved Pairs quiz misses are keyed by them).
- House cards list items only, no story text. `more` items are for cards only; quizzes use `topics`.
- House tales follow one person (Ramesh Sharma) through a year. The planet appears only in the heading, never in the
  tale. A tale uses only its own house's topic words (no "abroad" outside House 12); witness tales 13-16 are the
  exception. Leave out suicide, virginity and explicit sexual items.
- A new `localStorage` key holding user data must be added to `BACKUP_KEYS` and merged in `lib/backup.ts`.
- Keep both `suppressHydrationWarning` attributes in `layout.tsx` (`<html>` theme script, `<body>` extensions).
- UI classes: `card`, `card-accent`, `step-badge`, `section-title`, `field-label`, `btn-primary`, `btn-secondary`
  (`globals.css`). Check 390 px width and print.

## Layout

`src/app/` pages (home, `new-prediction`, `houses`, `quick-methods`, `prastar`, `guide`, `reference`);
`src/components/`; `src/lib/engines/` (calculation); `src/lib/data/`; `src/lib/__tests__` and
`src/lib/engines/__tests__`; `scripts/` (extractors, oracle, browser checks); `electron/`.

Key engines: `figure`, `kundali`, `prediction`, `timing`, `quick-duration`, `predict` (`runPrediction`, what the page
calls), `judgement`, `scenario`, `procedures`, `strength`.

## Commands

```bash
npm run dev               # http://localhost:3001 (port is pinned; 3000 clashes with Nameology)
npm run build && npm start
npm test                  # Vitest
npm run validate:oracle:all   # independent cross-check; run after engine changes
npm run check:browser     # needs `npx next start -p 3001` after a build
npm run check:app         # installed Ramal.app
npm run electron:install  # rebuild and install /Applications/Ramal.app
npm run check:installed   # expect OK
```

## Finishing a change

- After changes to `src/**` or `electron/**`, run `npm run electron:install` then `npm run check:installed`.
- **"Update app"** means Mac app **and** commit + push to `main`. Commit or push only when asked.
- **iPad / web hosting:** `.github/workflows/pages.yml` publishes every push to `main` to
  `https://venkatps2020.github.io/Ramal/` (`npm run build:pages`, `basePath: /Ramal`).
- `output: 'export'` is gated on `ELECTRON_BUILD=true`. After an Electron or Pages build, run `npm run build` again
  before `npm start`.
- The browser-check scripts still use some older screen text. Set `ramal.welcomeSeen.v1` in browser tests.
- Version is bumped by hand in `package.json` and the footer.

## Open items

E5 (real readings), Dhruvank key, class business table figures 4 and 12 (same text in the photos).
Not built: in-app workbook import. Roadmap: `docs/roadmap-phases-3-7.md`.
