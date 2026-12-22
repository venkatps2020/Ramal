# Decisions pending (owner)

Open questions where the sources are silent, disagree, or need an owner ruling. Until decided, the app does what the
"Current behaviour" column says. Last updated 2026-12-22 (after the source-gap re-check, questions review and owner rulings 43-46). The app shows this list in Reference > Sources; after editing, run
`python3 scripts/extract-decisions.py` to refresh it.

## Summary (2026-12-21)

| Group | Items |
|---|---|
| Not yet built | Spreadsheet import inside the app (load a new workbook, keep versions, approve changes) |
| Needs a ruling (4) | 1 thief in House 9/10; 3 workbook cell P31 Q31; 13 rule 5.8 mixed-gender figures; 18 Sopan ladder |
| Source gaps (re-checked in book and notes 2026-12-22) | 4 decided (Rahu 8, Ketu 9); 5 decided (Jamaat's children line is read as Farha's); 6 deity for Utpatul Kharij: resolved by position, both agree; 14 figures a rule does not cover; 24 verified in book and notes, 25 money fraud verified |
| Derived rules to confirm (3) | 8 comparing options; 9 DOB tie-break; 10 bracketing step |

## Not yet built

| Item | What it would do | Current state |
|---|---|---|
| Spreadsheet import | Load a new or corrected workbook inside the app, keep versions, and approve changes before they go live (spec section 18). | Data is extracted once by scripts (scripts/extract-*.py) and built into the app; re-run the script and rebuild after a workbook changes. |

## Needs a ruling

| # | Topic | Question | Current behaviour | Where |
|---|---|---|---|---|
| 1 | Judgement item 26, thief insider/outsider | The notes (House 7 Q11) and Final book p. 336 give no reading when the result figure sits in House 9 or 10. Read the next house that holds the figure, or just say there is no reading? | Reads the next house holding the figure; if none, "No reading in the sources". | `engines/judgement.ts` R26, `data/judgement-reference.ts` `thiefByHouse` |
| 3 | Workbook cell P31 Q31 | The workbook still has the old text ("...whatever item you trade in [will bring loss]."). Fix it in the workbook? | The extraction script applies the correction, so the app shows the corrected text. | `scripts/data/prastar-corrections.json`, sheet "Prastar 31", cell C36 |
| 13 | Classical rule 5.8, child's gender | Rule covers masculine, feminine and neuter figures; five figures have mixed genders (e.g. Neutral/Male). | Reports the mixed gender and the figure's leaning. | `engines/house-rules.ts` CHILD_GENDER |
| 18 | Strength: Sopan Chakra | The notes give the ladder table (2.8) and a description (11.8) but no rule that turns a chart into a reading. | Not computed; the ladder is shown in Reference > Charts & tables. | -- |

## Source gaps (app reports them; confirm or supply a value)

| # | Topic | Gap | Current behaviour |
|---|---|---|---|
| 4 | Item 16, number of children | DECIDED 2026-12-22 (owner): the Rahu figure (Utpatul Kharij #12) = 8 children and the Ketu figure (Kabjatul Kharij #3) = 9. The notes (Q11) and book p. 327 give counts for the seven planets only. | Counts 8 and 9, with a note that they come from the owner, not the sources. |
| 5 | Today's forecast (H9.9) | DECIDED 2026-12-22 (owner): both sources (notes 5.3.6 Q8, book p. 341) print "happiness from children" under Jamaat and have no Farha line; the line is read as Farha's. Jamaat (#4) now has no line of its own. | Farha: "Happiness from children; chances of fun and entertainment." Jamaat: "no reading in the sources" (with a note explaining the ruling). |
| 6 | Deity (H9.4) | Re-checked 2026-12-22 against book pp. 330-331 and notes Q14. Notes: no Utpatul Kharij line; Utpatul Dakhil = Devi (or Hanuman). Book: the list runs in figure order, and the first line printed "Utpatul Dakhil" (Hanuman) sits between Nusrat Dakhil (#11) and Naki (#13), i.e. in Utpatul Kharij's place (#12); the second "Utpatul Dakhil" (Devi) comes after Naki, in #14's place. Both sources agree with the app by position. Likely a printing slip in the book. | Utpatul Kharij = Hanuman (book, by position); Utpatul Dakhil = Devi or Hanuman (notes + book). Treat as resolved unless you want it printed differently. |
| 14 | Classical rules: figures not covered | Several rules name no reading for some figures (e.g. 1.1 Jamaat, Ijjatama, Tareekh; 1.3 a repeat in House 7; 7.1 Farha, Tareekh; 7.8 and 9.4 Naki; 10.1 job type for Jamaat, Utpatul Kharij, Naki). Both sources agree. | "The rule gives no reading" for that figure. |
| 24 | Houses Summary: House 3 "early/basic primary education" | Re-checked 2026-12-22: SUPPORTED. The Final book House 3 page lists "Early Education, Schooling" and notes table 3.2 lists "Early schooling (Grades 1-7)" under House 3. Basic studies / fundamentals are also under House 5 in both. (Earlier check looked only at book pp. 310-313.) | Shown as in the Houses Summary; now verified. |
| 25 | Houses Summary: House 6 "digital fraud" | Re-checked 2026-12-22: PARTLY SUPPORTED. Book House 6 page lists "Black Magic, Sorcery, Deceit, Fraud (in terms of money)" and notes 3.2 lists "Deceit & financial fraud". The word "digital" is the Summary's modern wording; the sources say money fraud. | Shown as in the Houses Summary; money fraud verified, "digital" is a modern gloss. |

## Derived rules to confirm (no rule in any source)

| # | Topic | Rule the app uses |
|---|---|---|
| 8 | Comparing two options (H2.3, H2.45, H10.3) | One cast per option on the same formula; Yes beats No, then the more auspicious figure, then the higher superiority Rank (1 = highest). |
| 9 | DOB tie-break (H5.17) | When several years give Yes: more auspicious House 5 figure first, then Rank. This is the only order that fits the notes' example ("Card 9 outranks 8 & 15"); Rank alone does not. |
| 10 | Bracketing (H5.9, 5.21, 5.22) | After a Yes and a No, the next value is halfway between them (the notes' example steps 241, 245, 248). The first jump and the smallest difference are set by the user (defaults 10 and 1). |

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
| 31 | Revision vs book (owner: the book is authentic, 2026-12-21): 4.5 missing person | Book: low chance of being alive for Kabjatul Kharij, Ukla, Humra, Utpatul Kharij, Naki (Revision: three figures; not followed). The Revision's "alive and returns" line for Dakhil/Bayaj agrees with book 4.6 and is added. |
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
| 44 | Today's forecast, Farha (was 5) | Jamaat's "happiness from children" line (printed under Jamaat in notes 5.3.6 Q8 and book p. 341) is read as Farha's -- owner ruling 2026-12-22. Jamaat then has no line of its own. |
| 45 | Judgement item 42, coming year | Removed from the app (owner, 2026-12-22): the Quick Answers "Year Ahead" option covers it. The Judgement Library has 41 rules. |
| 46 | Questions added and removed (2026-12-22) | 26 labelled extra questions added (`extra-questions.ts`, not from the book or notes); 50 reworded repeats removed from the app (`duplicate-questions.ts`; the generated notes data is untouched). Houses Summary Quick Lookup questions added to each house panel. |
