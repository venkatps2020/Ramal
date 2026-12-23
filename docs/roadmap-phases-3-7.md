# Roadmap: Phases 3 to 7

Status (2026-12-18): all phases are done. Phases 0-2 (source audit, notes extraction, 16-house engine, casting,
Inqilab, chaining, Prastar, guided procedures, scenarios, explanations, multi-cast tools) came first; each phase
below is marked DONE with what was built. Open owner decisions are in `decisions-pending.md`.

The phase names come from the upgrade plan agreed in December 2026. That plan's detailed text was not saved, so the
contents below are rebuilt from the notes' own structure (section numbers refer to
`Ramal_Shastra_Notes_Final.docx`) and from what the app already has. Each phase was confirmed and built in order. Standing rules apply throughout: the notes override every other source, the Final Ramal book fills the
notes' gaps, English only on screen, every answer shows its working and its source.

## Phase 3: House pages -- DONE (2026-12-18)

Built: `/houses` index with the 3.5 cheat sheet; `/houses/1`-`/houses/16` with tabs for the classical rules on a chart,
the notes' house section, the 50 questions ("Ask this" opens New Prediction set up) and the scenarios and relatives.
All 101 classical rules computed and read against the Final book. Details in CLAUDE.md.


One page per house (1 to 16) gathering everything the notes say about it, reachable from the house picker, the
result and the Reference.

**Contents of each page (houses 1-12, notes chapters 5-8):**
- Core metadata: the house's Sthir figure, Arabic and Sanskrit names, pattern, element, lord, sign, trikona family
  and witness house (x.y.1).
- Grouped significations: relatives, matters, body parts (x.y.2).
- Interpretation rules and special techniques: e.g. House 5 is never +1, the 5-step H9 & H2 investment check, the
  Direct H3/H4/H6/H7/H8/H12 technique tables (x.y.3).
- Character profile of the house's own figure (x.y.4).
- The 50-question bank for the house, each question launching a prediction with its method and formula already
  set (x.y.5).
- **Classical Prashna Samooh rules** (x.y.6): the house's short Q&A rules, e.g. House 1 Q1-Q7 (happy life, health,
  old age, lucky planet and day, lifespan, troublesome years, desired work), House 5 Q1-Q16, House 9 Q1-Q9, House 2
  Q1-Q9, House 6 Q1-Q8, House 10 Q1-Q11, House 3 Q1-Q4, House 7 Q1-Q16, House 11 Q1-Q4, House 4 Q1-Q9, House 8
  Q1-Q3, House 12 Q1-Q5. Each becomes a computed reading on the current chart. Already built: lucky colour (11 Q3),
  deity (5 Q14), today and New Year (9 Q8-Q9), number of children (5 Q2), thief insider/outsider (7 Q11). The rest
  (about 95 of the 101) are new; each is checked against the matching Final book page, as was done for those five.
- The related scenarios (section 3.4) and relationships (section 3.3) that start in this house.

**Witness houses 13-16 (notes chapter 9):** the witness breakdown (9.1), the character profiles of figures 13-16
(9.3), and the 50-question diagnostic questionnaire per witness house (9.4, 200 in total).

**Also:** the one-page quick-scan cheat sheet of all 16 houses (3.5) as an overview page linking to each house.

**Already in the app to reuse:** `HouseDetailPanel`, `WitnessHousePanel`, `data/houses.ts`, the notes question bank,
`technique-tables.ts`, `notes-matrix.ts`.

## Phase 4: Strength layer -- DONE (2026-12-18)

Built: a "Strength of the answer" card on every result with element strength, the opposition aspect, the witness
house, Avdah life status of the question-house and result figures, repetition, own-house figures, Dhuank pace, and
(for House 7) the Avdah friend / enemy pair. Sopan Chakra is not computed (no rule in the notes). Details in CLAUDE.md.


Readings that grade how strong a result is, shown next to the Yes/No and never changing it unless the notes say so.

- Element strength and the three-fold friendship of figures (2.5, 2.6, 2.6.1-2.6.2, 2.11).
- Positional strength (Sthan Bali) beyond the queried house: figures in their own Sthir house anywhere in the chart
  (2.6).
- Avdah / Tamtam row chart: whether a figure is alive or dead (2.7, 2.7.1), and the friend / enemy / neutral lookup
  for comparing two figures (2.9). Candidate input for comparisons and competition questions (see
  `decisions-pending.md` item 8).
- Sopan Chakra ladder (2.8) and the Sopan / Dhuank elemental analysis (11.8).
- Aspect (Drishti) of figures on the question house, with the business-opposition worked example (2.12, 2.12.1).
- Repetition of figures, Takrarikaran (3.0): a figure appearing more than once intensifies that matter.
- Parent reversal and supporting triads (3.0).
- Output: a "Strength" card on the result with each factor, its rule and its source.

## Phase 5: Alternative methods and the Vowel / Swar module -- DONE (2026-12-18)

Built: `/quick-methods` with First figure (Shakunavali, Prashnavali, Chakravali with weekday / 5th-night timing),
the 16-question Ramal Shodashi chart (vowel tables), the number grid and the four yantras with 18 topic tables; the
Vijadah row time chart as an alternative timing line on the result. Details in CLAUDE.md.


Other ways of reading a question, each as its own tool.

- **Method A, first figure alone** (11.9): Shakunavali and Prashnavali readings from a single cast figure, without
  the 16-house chart.
- **Method B, Chakravali** (11.10): planetary rulership interpretation, including the daytime versus fifth-night
  window.
- **Method C, Ramala numerology** (11.11): the two-step number grid and the four magic squares (yantras). Also the
  numerology cross-check the DOB procedure's step 4 asks for.
- **Vijadah row time chart** (2.10): the time calculation method not yet used by the timing engine.
- **Vowel / Swar module (Trifala Ramal):** source `Answers to the Vowel Letters - Trifala Ramal.xlsx` and `.pdf`.
  Sheet 1 is the question wheel (Prashna Chakra, 16 figure sequence); sheets 2-18 give, for each vowel (a, aa, i, ii,
  u, uu, ri, lri, e, ai, o, au, am, ah), the answer for each of the 16 figures, in Hindi with an English line. To do:
  extract to data, show English only, and resolve the duplicate sheets with an owner ruling: ri appears on sheets 8-10 (sheet 10 is marked "second printed
  copy" and repeats sheet 9; sheet 8 gives different answers), lri on sheets 11-12 with different answers, and the
  only ai sheet is itself marked "second printed copy". The earlier source review
  also found a vowel-order conflict to settle.

## Phase 6: Practitioner guide and remedies -- DONE (2026-12-18)

Built: `/guide` (practitioner guide 1.1-1.5, remedies by planet 4.0-4.1, special rituals 4.2), "Before you cast" on New
Prediction (golden casting rule, 3-6-9 invocation, six ethical boundaries) and "Remedies to consider" on each result
(planets of the result and question-house figures, with the Mercury house-specific remedies). Details in CLAUDE.md.


Guidance for the person giving the reading, and remedies to suggest after it.

- Practitioner guide (notes chapter 1): origins and ethical boundaries (1.1), the six-item consecrated kit (1.2),
  the daily Upasana, Swara Yoga and Badha Nivarak shield with worked examples (1.3), consecrating the dice and the
  Runa Mochana Mangala Stotram (1.4), the 27 Nakshatra deity mantras lookup (1.5). The 3-6-9 pre-casting invocation
  and the golden casting rule (one method per consultation, no re-casting a disliked result) shown before casting.
- Remedies (notes chapter 4): the planetary significations, thief profiles and Navagraha remedies per planet (4.0,
  4.1), with the house-specific exceptions (e.g. avoid green when Mercury is afflicted in Houses 3, 8 or 12); the
  specialised rituals compendium, items 1-7 (4.2: Navratri coconut, Supari lost-item ritual, Dhanteras worship and
  others).
- Link from a result to the remedies for the planet of the figure that caused it, marked as guidance, not as part
  of the judgement.
- Mantra and stotram texts: English transliteration only, per the English-only rule; confirm with the owner how
  these should appear.

## Phase 7: Reference tabs -- DONE (2026-12-18)

Built: Reference regrouped (Figures / Houses / Timing & answers / More) with new tabs Classification, Charts & tables
(house elements, Avdah with friend / enemy, Sopan ladder, Mukabil Drishti, Vijadah), Figure in house (16 x 16), Scenarios,
Prastar index (search + 128 charts), Vowel chart, Remedies and Sources (documents + decisions). `?tab=` opens a tab.
All seven phases of this roadmap are now done.

Follow-up: `/prastar` walks through the 31 Sangraha answers for the current chart (one at a time or all on one
page, grouped, printable, each linking to the Yes / No question for its house).


Extend the Reference page (today: Sthir Kundali, Figures, Houses, Timings, Relationships, Glossary).

- **Sequential effects matrix:** all 16 figures in all 16 houses (notes chapter 10, groups A-D), searchable by
  figure or house. (`notes-matrix.ts` already holds the data.)
- **Scenarios:** the 102 multi-house scenarios (3.4) as a browsable table.
- **Classification:** the four groups (Dakhil, Sabit, Munqalib, Kharij) with diagrams (2.2) and nature / element
  classification (2.13).
- **Harfa tables:** all 16 Harfa (Ramal Pravesh) lookup tables (11.7).
- **Avdah, Sopan and friendship tables** (2.7-2.9, 2.11), once Phase 4 has the data.
- **Prastar index:** the 128 Prastars with their 31 answers, searchable.
- **Remedies and mantras** (from Phase 6) and the **Vowel answers** (from Phase 5).
- **Sources:** which document and page each rule comes from, and the decisions in `decisions-pending.md`.

## Suggested order

Phase 3 first: it reuses the most existing data, and its Classical Prashna Samooh rules are the largest body of
source rules not yet computed. Phase 7 can be built alongside it, since most tabs are views of data already in the
app. Phases 4, 5 and 6 each need fresh extraction from the notes and owner rulings on conflicts.

## Added after Phase 7: learning the houses (2026-12-23)
On Reference > House meanings, in the cheat sheet. Study aids only; no rule or calculation changed.
- Learn: card pictures and full item lists, nine story sets with underlined key words and read-aloud (the first is a
  two-paragraph tale per house, led by its planet), "Don't mix up"
  groups, a one-page print sheet, and the reader's own word for each house.
- Practise: Daily five (with a streak, also linked from the home page), match-the-following quiz, Pairs quiz,
  Reverse quiz and Real questions. Missed questions come back.
- Saved on each device only (not shared between the Mac app and the iPad site).
