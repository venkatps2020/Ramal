# Decisions pending (owner)

Open questions where the sources are silent, disagree, or need an owner ruling. Until decided, the app does what the
"Current behaviour" column says. Last updated 2026-12-21 (after the Ramal Notes Revision and Houses Summary checks). The app shows this list in Reference > Sources; after editing, run
`python3 scripts/extract-decisions.py` to refresh it.

## Summary (2026-12-18)

| Group | Items |
|---|---|
| Not yet built | Spreadsheet import inside the app (load a new workbook, keep versions, approve changes) |
| Needs a ruling (10) | 1 thief in House 9/10; 2 children rules 15 vs 16; 3 workbook cell P31 Q31; 11 rule 7.2 H1 + H2 or H1 + H12; 12 rule 10.3 H1 + H3 or H1 + H10; 13 rule 5.8 mixed-gender figures; 16 element of each house; 17 Avdah friend / enemy cells; 18 Sopan ladder; 23 element of Tarikh |
| Source gaps (6) | 4 child count for Rahu / Ketu; 5 today's line for Farha; 6 deity for Utpatul Kharij; 7 deity question under House 9; 14 figures a rule does not cover; 15 partial names in the book |
| Derived rules to confirm (3) | 8 comparing options; 9 DOB tie-break; 10 bracketing step |

## Not yet built

| Item | What it would do | Current state |
|---|---|---|
| Spreadsheet import | Load a new or corrected workbook inside the app, keep versions, and approve changes before they go live (spec section 18). | Data is extracted once by scripts (scripts/extract-*.py) and built into the app; re-run the script and rebuild after a workbook changes. |

## Needs a ruling

| # | Topic | Question | Current behaviour | Where |
|---|---|---|---|---|
| 1 | Judgement item 26, thief insider/outsider | The notes (House 7 Q11) and Final book p. 336 give no reading when the result figure sits in House 9 or 10. Read the next house that holds the figure, or just say there is no reading? | Reads the next house holding the figure; if none, "No reading in the sources". | `engines/judgement.ts` R26, `data/judgement-reference.ts` `thiefByHouse` |
| 2 | Judgement items 15 and 16, children | Item 16 checks "children promised" with the notes' rule (5.2.7 Q1: House 5 entering/fixed figure, or Lahyan). Item 15 ("Will there be a child?") still uses Ramal-jyotish: House 5 + (H1 + H7) entering/fixed. They can disagree on the same chart. Switch item 15 to the notes' rule? | Item 15 on Ramal-jyotish; item 16 on the notes. | `engines/judgement.ts` R15, R16 |
| 3 | Workbook cell P31 Q31 | The workbook still has the old text ("...whatever item you trade in [will bring loss]."). Fix it in the workbook? | The extraction script applies the correction, so the app shows the corrected text. | `scripts/data/prastar-corrections.json`, sheet "Prastar 31", cell C36 |
| 11 | Classical rule 7.2, second marriage (man) | Both the notes and Final book p. 334 test "(1) + (2)" alongside H1 + H7 and H1 + H12. It may be a misprint for (1) + (12). | Follows the text as printed: H1 + H2. | `data/house-rules.ts` 7.2 |
| 12 | Classical rule 10.3, government approval | Final book p. 342 reads H1 + H3; the notes write "1st and 3rd [or 10th]". | Shows H1 + H3, then H1 + H10 as the alternative. | `data/house-rules.ts` 10.3 |
| 13 | Classical rule 5.8, child's gender | Rule covers masculine, feminine and neuter figures; five figures have mixed genders (e.g. Neutral/Male). | Reports the mixed gender and the figure's leaning. | `engines/house-rules.ts` CHILD_GENDER |
| 16 | Strength: element of each house | Notes 2.6 / 2.11 make each house the element of its own Sthir figure (Fire 1, 3, 10, 12...). The notes' 2.6.2 example and the Final book p. 316 group houses by trikona (Fire 1, 5, 9, 13...). | Uses 2.6 / 2.11; shows the other scheme's grade when it differs. | `data/strength-tables.ts` |
| 17 | Strength: Avdah friend / enemy table | Three cells differ between notes 2.9 and book p. 279 (Friend of 7 and 8, Neutral of 4). | Uses the notes. | `data/strength-tables.ts` AVDAH_RELATION |
| 18 | Strength: Sopan Chakra | The notes give the ladder table (2.8) and a description (11.8) but no rule that turns a chart into a reading. | Not computed; the ladder is shown in Reference > Charts & tables. | -- |
| 23 | Element of Tarikh (#16) | The Final book's Sthir Kundali (p. 97) gives Tarikh the Air element; the notes and the book's own p. 315 put it in Water. | Uses Water. | `data/figures.ts` |

## Source gaps (app reports them; confirm or supply a value)

| # | Topic | Gap | Current behaviour |
|---|---|---|---|
| 4 | Item 16, number of children | No count for the Rahu figure (Utpatul Kharij #12) or the Ketu figure (Kabjatul Kharij #3) in the notes or the Final book. | "No count in the sources". |
| 5 | Today's forecast (H9.9) | Neither the notes (5.3.6 Q8) nor Final book p. 341 has a day line for Farha (#5). The Jamaat line ("happiness from children") may belong to Farha. | Farha: "no reading in the sources"; the Jamaat line stays on Jamaat as printed. |
| 6 | Deity (H9.4) | The notes skip Utpatul Kharij. The book's line in that position (p. 330) names Hanumanji but is labelled Utpatul Dakhil. | Utpatul Kharij = Hanuman (book, by position); Utpatul Dakhil = Devi or Hanuman (notes). |
| 7 | Deity (H9.4) | The question bank puts this under House 9 ("Planet Lord Lookup"), but both deity tables read House 5. | Reads House 5. |
| 14 | Classical rules: figures not covered | Several rules name no reading for some figures (e.g. 1.1 Jamaat, Ijjatama, Tareekh; 1.3 a repeat in House 7; 7.1 Farha, Tareekh; 7.8 and 9.4 Naki; 10.1 job type for Jamaat, Utpatul Kharij, Naki). Both sources agree. | "The rule gives no reading" for that figure. |
| 15 | Classical rules: book prints a partial name | The book prints "Nusratul" without Kharij/Dakhil in 2.8, 7.3 and 9.5, and drops the 7th house in 7.6. | Follows the notes' reading (Dakhil; 7th). |
| 24 | Houses Summary: House 3 "early/basic primary education" | Not in the Final book (pp. 310-313) or the notes; the notes put basic studies under House 5. | Shown as in the Houses Summary; unverified. |
| 25 | Houses Summary: House 6 "digital fraud" | Not in the Final book or the notes. | Shown as in the Houses Summary; unverified. |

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
