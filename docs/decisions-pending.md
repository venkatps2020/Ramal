# Decisions pending (owner)

Open questions where the sources are silent, disagree, or need an owner ruling. Until decided, the app does what the
"Current behaviour" column says. Last updated 2026-12-26. The app shows this list in Reference > Sources; after editing, run
`python3 scripts/extract-decisions.py` to refresh it.

## Summary (2026-12-22)

| Group | Items |
|---|---|
| Not planned | Spreadsheet import inside the app (owner, 2026-12-22: leave it) |
| Needs a ruling | None |
| Source gaps | 14 figures a rule does not cover: confirmed, shown as no reading (9.4 Naki now read from the book) |
| Waiting on a source | Dhruvank numeric codes |

## Still open

| # | Topic | Gap | Current behaviour |
|---|---|---|---|
| D1 | Dhruvank numeric codes (such as "2,5,2") | No decoding key yet. | Not parsed or used. |
| D2 | Follow-up houses, and H5 Q2 whose follow-up only repeats the first answer (House 5 is read alone). | The owner is reviewing Ramal follow-up questions 2026-12-26.docx. | The houses as first set; H5 Q2 unchanged. |

## Latest answers (2026-12-22)

| # | Topic | Ruling |
|---|---|---|
| 1 | Thief insider/outsider, result in House 9 or 10 | Keep: read the next house holding the figure, else "No reading in the sources". |
| 3 | Workbook cell P31 Q31 | Confirmed text: "Except for a red-colored item, and whatever item you trade in." The app already shows it; the workbook was corrected 2026-12-25. |
| 13 | Rule 5.8, mixed-gender figures | Ukla, Ankish, Nusratul Kharij, Tariq (Neutral/Female) = daughter; Bayaz, Ijjatma (Neutral/Male) stay mixed, leaning son. Derived from the gender tags, book p. 97. |
| 18 | Sopan Chakra | Reference table only; nothing is computed. |
| 8-10 | Comparing options, DOB tie-break, bracketing step | Confirmed as app heuristics and labelled so. |
| 14 | Figures a rule does not cover (1.1, 7.1, 7.8, 10.1) | Shown as no reading. |
| 14c | Rule 9.4, Naki gemstone | Gomed, the book's line in Naki's position (owner, 2026-12-26; replaces the derived Red Coral). |
| 14e | Rule 1.3, repeat in House 7 | No reading: the book gives none for House 7 (owner, 2026-12-26; the Revision gap-fill is removed). |
| S2 | 26 added questions | Keep. Later (2026-12-24) five removed as repeats: 21 remain (rows 47-48). |
| S3 | 50 removed repeat questions | None to restore. 10 more removed 2026-12-24: 60 in all (row 48). |
| S4 | Inqilab in the quick "Find your question" tab | Superseded: the tab was removed (owner, 2026-12-26); Ask a Question covers it. |
| S6 | Agam / Nirgam for incoming questions | Anything incoming starts on Agam (owner, 2026-12-26): job abroad, bail, student visa, frozen funds or seized goods released, encroached land regained, job transfer approval, a parcel or courier arriving, and recovery of health (a question about the illness leaving stays Nirgam). |
| S7 | Follow-up questions and the type check across all questions | Two-part questions ask their first part and offer the second as a follow-up; its house is the app's suggestion, approved by the owner (2026-12-26), not from the notes or book. Going out (flight, shrine visit, treatment abroad, cramps resolving) is Nirgam; clarity, advancement or progress gained is Agam. Selling merchandise (H2 Q16) and rehab sobriety (H12 Q34) are unchanged. House 1 questions keep adding House 1 to House 1. |
| S5 | Spreadsheet import inside the app | Leave it; not to be built. Workbooks are re-extracted by script. |
| 40 (re-confirmed) | Element of Tariq | Stays Water. Book p. 97 shows Air; p. 315 lists it under Water, giving four figures per element. |

Education houses (2026-12-24, Final book wins; book pp. 30, 38, 55, 327-328): schooling, effort and conduct are
House 3; stream or field, exam results and university admission and post-graduation are House 5; higher studies and professional
degrees are House 9. Notes questions 3.7, 3.8 and 3.43 (stream, exam) are asked in House 5; 15.8 now asks about
effort and conduct; the House 3 significations line is reworded in `scripts/extract-house-pages.py`.

## Sources not used (by ruling: the notes override)

- Ramal-jyotish p. 17: today's forecast from H1 + H11 (auspicious = gain). The notes' H9 + H1 table is used.
- Ramal-jyotish pp. 15-16: the old methods for items 16 and 26.

## Plan phases 3-7

All built (2026-12-18); see `roadmap-phases-3-7.md`. Follow-up built: `/prastar` walks through the 31 Sangraha answers
for the current chart (one at a time or all on one page, grouped, printable, each linking to its Yes / No question).

## Decided (owner rulings)

| # | Topic | Ruling (2026-12-18) |
|---|---|---|
| 19 | Chakravali lords | Follow the Final book p. 97 (Sthir Kundali): Kabjatul Kharij = Ketu (Sunday night), Utpatul Kharij = Rahu (Saturday night). Notes 11.10's swapped table is not followed; the app says so on the reading. |
| 20 | 16-question chart, questions 6 and 7 | Agreed: each question is paired with the answers that address it (6 = stolen property, 7 = sincerity). |
| 21 | 16-question chart, duplicate sheets | Agreed: Page 10 (a repeat of Page 9) is skipped; Pages 8/9 = ri/ree, 11/12 = lri/lree. |
| 22a | Unborn child's sex (rule 5.8, 16-question chart Q12, Sangraha question 13) | Give the reading. A one-line note cites notes 1.1.2 boundary 3. Sangraha question 13 is no longer withheld; its Prastar answer shows with the same note (`TOPIC_NOTES`). |
| 22b | Gambling, lottery, betting, markets readings | Follow the notes and the book and interpret them (rule 5.16 and the markets questions stay as the sources give them). |
| 22c | Casting on Amavasya, Purnima and Tuesdays | Do not block; show a message. New Prediction shows it when the current lunar day is Amavasya or Purnima, or today is Tuesday (`lib/casting-day.ts`). The chart-based ban (Jamaat / Tariq in Place 1 or 15) is unchanged. |
| 26 | Revision vs book (owner: the book is authentic, 2026-12-21): 1.1 happy life | Book: shubh Dakhil / Sabit happy; Utpatul Dakhil is only madhyam shubh, so moderate (Revision: happy). Jamaat and Ijjatama moderate from the Revision (book silent). |
| 27 | Revision vs book (owner: the book is authentic, 2026-12-21): 2.6 loan recovery | Book: only inauspicious Kharij gives partial recovery; Ukla and Naki mean none (Revision adds Munqalib: not followed). |
| 28 | Revision vs book (owner: the book is authentic, 2026-12-21): 4.2 property in destiny | Book: any Dakhil or Sabit figure (Revision: shubh only; not followed). |
| 29 | Revision vs book (owner: the book is authentic, 2026-12-21): 4.3 buying a house | Book: average profit for the three Dakhil figures; Ankish, Kharij, Munqalib mean loss (Revision: certain profit, moderate for others; not followed). |
| 30 | Revision vs book (owner: the book is authentic, 2026-12-21): 4.4 water in a well | Book: not lasting for Ankish, Kabjatul Kharij, Ukla, Utpatul Kharij, Nusratul Dakhil (Revision lists Nusratul Kharij; not followed). |
| 31 | Revision vs book (owner: the book is authentic, 2026-12-21): 4.5 missing person | Book: low chance of being alive for Kabjatul Kharij, Ukla, Humra, Utpatul Kharij, Naki (Revision: three figures; not followed). The Revision's \"alive and returns\" line is removed (2026-12-26). |
| 32 | Revision vs book (owner: the book is authentic, 2026-12-21): 4.7 current house, 4.9 buried treasure | Book lists (4.7: nine figures; 4.9: any Sabit or Dakhil) are kept; the Revision's narrower lists are not followed. |
| 33 | Revision vs book (owner: the book is authentic, 2026-12-21): Gap-fills taken from the Revision | 2.1 and 2.7 (Jamaat, Ijjatama as delayed gain; loss for inauspicious figures in 2.7), 3.4 (lasting vs short-lived writer split), 1.3 (a repeat of House 1 in House 7 = spouse trouble). |
| 34 | Revision vs book (owner: the book is authentic, 2026-12-21): Houses Summary corrections | House 9: long journeys within the country (foreign travel is House 12); House 10: a son's illness (not a great-grandson), per the book. |
| 35 | Children, items 15 and 16 (was 2) | Book is authentic: Final book p. 326 reads House 5 directly (Dakhil, Sabit, or Lahyan). Item 15 now uses that rule; the older Ramal-jyotish rule is dropped. 2026-12-21. |
| 36 | Rule 7.2, man's second marriage (was 11) | Book p. 334 prints "(1) + (2)" but its next sentences use H1 + H12 and H1 + H7, so the rule tests H1 + H12 (final figure and H1 + H12 auspicious). 2026-12-21. |
| 37 | Rule 10.3, government approval (was 12) | Book p. 342: H1 + H3 only. The notes' "[or 10th]" alternative is removed. 2026-12-21. |
| 38 | Element of each house (was 16) | Book p. 316 (houses by trikona: Fire 1, 5, 9, 13; Air 2, 6, 10, 14; Water 3, 7, 11, 15; Earth 4, 8, 12, 16) is used for grading. The notes' 2.6 / 2.11 scheme is no longer used or shown (owner, 2026-12-21: figures and elements cite only the book). 2026-12-21. |
| 39 | Avdah friend / enemy table (was 17) | Book p. 279 values: Friend of 7 = 00-0, Friend of 8 = --00, Neutral of 4 = -00-. 2026-12-21. |
| 40 | Element of Tariq (was 23) | **Water** -- owner ruling 2026-12-21: Tariq is Water in the Sthir Kundali (book p. 315, notes, Revision). Supersedes the interim Air ruling based on book p. 97 and Ramal-jyotish p. 4. |
| 41 | Deity question house (was 7) | House 5, as book p. 330 says. 2026-12-21. |
| 42 | Partial names in the book (was 15) | The notes spell the full names (Nusratul Dakhil, 7th house); the Revision agrees for 2.8. The notes' reading is followed. 2026-12-21. |
| 43 | Item 16, children of the Rahu and Ketu figures (was 4) | **8** for the Rahu figure (Utpatul Kharij #12) and **9** for the Ketu figure (Kabjatul Kharij #3) -- owner ruling 2026-12-22. Not in the notes or the book. |
| 44 | Today's forecast, Jamaat and Farha (was 5) | As printed on book p. 341: the "happiness from children" line is Jamaat's and Farha has none (owner, 2026-12-26; replaces the 2026-12-22 ruling). |
| 45 | Judgement item 42, coming year | Removed from the app (owner, 2026-12-22): the Quick Answers "Year Ahead" option covers it. The Judgement Library has 41 rules. |
| 46 | Questions added and removed (2026-12-22) | 26 labelled extra questions added (`extra-questions.ts`, not from the book or notes); 50 reworded repeats removed from the app (`duplicate-questions.ts`; the generated notes data is untouched). Houses Summary Quick Lookup questions added to each house panel. |
| 47 | Extra questions tidied (2026-12-24) | Added House 2 Q51 (inheritance / family cash share) removed as a repeat of 2.8, so 25 extras remain. 6.51 and 12.53 reworded so that Yes means safe, matching their rule. Cheat sheet House 2 now says "Share in family settlement", not "Inheritance share". |
| 48 | Second tidy of repeats (2026-12-24, owner approved) | Removed: extras 1.51, 1.52, 4.52, 11.52; notes repeats 3.42, 4.45, 5.48, 6.47, 8.44, 9.50, 10.45, 11.49, 12.41, 12.48. 21 extras remain (none in House 1); 60 notes repeats listed in `duplicate-questions.ts`. |
| 49 | Question numbers on screen (2026-12-24, owner: no gaps) | Screens show a continuous 1, 2, 3... per house (`displayNo`). The internal `house.no` is unchanged (links, saved readings, removed list). |
| 50 | Book questions, pp. 318-349 (2026-12-26, owner) | The 101 classical questions follow the Final book exactly, with no gap-fills from the notes or Revision, and are answered in Ask a Question. A figure the book does not name gets no answer. Obvious misprints stay corrected (1.4 Venus 5, 5.2 Moon 3, 7.2 H1 + H12, 7.6 7th house). |
| 51 | Class business table, figures 4 and 12 (2026-12-26, owner) | Go by the photo: Jamaat and Utpatul Kharij keep the same work areas, as printed. |
