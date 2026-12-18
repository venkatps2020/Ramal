# Decisions pending (owner)

Open questions where the sources are silent, disagree, or need an owner ruling. Until decided, the app does what the
"Current behaviour" column says. Last updated 2026-12-18.

## Needs a ruling

| # | Topic | Question | Current behaviour | Where |
|---|---|---|---|---|
| 1 | Judgement item 26, thief insider/outsider | The notes (House 7 Q11) and Final book p. 336 give no reading when the result figure sits in House 9 or 10. Read the next house that holds the figure, or just say there is no reading? | Reads the next house holding the figure; if none, "No reading in the sources". | `engines/judgement.ts` R26, `data/judgement-reference.ts` `thiefByHouse` |
| 2 | Judgement items 15 and 16, children | Item 16 checks "children promised" with the notes' rule (5.2.7 Q1: House 5 entering/fixed figure, or Lahyan). Item 15 ("Will there be a child?") still uses Ramal-jyotish: House 5 + (H1 + H7) entering/fixed. They can disagree on the same chart. Switch item 15 to the notes' rule? | Item 15 on Ramal-jyotish; item 16 on the notes. | `engines/judgement.ts` R15, R16 |
| 3 | Workbook cell P31 Q31 | The workbook still has the old text ("...whatever item you trade in [will bring loss]."). Fix it in the workbook? | The extraction script applies the correction, so the app shows the corrected text. | `scripts/data/prastar-corrections.json`, sheet "Prastar 31", cell C36 |

## Source gaps (app reports them; confirm or supply a value)

| # | Topic | Gap | Current behaviour |
|---|---|---|---|
| 4 | Item 16, number of children | No count for the Rahu figure (Utpatul Kharij #12) or the Ketu figure (Kabjatul Kharij #3) in the notes or the Final book. | "No count in the sources". |
| 5 | Today's forecast (H9.9) | Neither the notes (5.3.6 Q8) nor Final book p. 341 has a day line for Farha (#5). The Jamaat line ("happiness from children") may belong to Farha. | Farha: "no reading in the sources"; the Jamaat line stays on Jamaat as printed. |
| 6 | Deity (H9.4) | The notes skip Utpatul Kharij. The book's line in that position (p. 330) names Hanumanji but is labelled Utpatul Dakhil. | Utpatul Kharij = Hanuman (book, by position); Utpatul Dakhil = Devi or Hanuman (notes). |
| 7 | Deity (H9.4) | The question bank puts this under House 9 ("Planet Lord Lookup"), but both deity tables read House 5. | Reads House 5. |

## Derived rules to confirm (no rule in any source)

| # | Topic | Rule the app uses |
|---|---|---|
| 8 | Comparing two options (H2.3, H2.45, H10.3) | One cast per option on the same formula; Yes beats No, then the more auspicious figure, then the higher superiority Rank (1 = highest). |
| 9 | DOB tie-break (H5.17) | When several years give Yes: more auspicious House 5 figure first, then Rank. This is the only order that fits the notes' example ("Card 9 outranks 8 & 15"); Rank alone does not. |
| 10 | Bracketing (H5.9, 5.21, 5.22) | After a Yes and a No, the next value is halfway between them (the notes' example steps 241, 245, 248). The first jump and the smallest difference are set by the user (defaults 10 and 1). |

## Sources not used (by ruling: the notes override)

- Ramal-jyotish p. 17: today's forecast from H1 + H11 (auspicious = gain). The notes' H9 + H1 table is used.
- Ramal-jyotish pp. 15-16: the old methods for items 16 and 26.

## Not started (plan phases 3-7)

House pages, strength layer, alternative methods and the Vowel/Swar module, practitioner guide and remedies,
Reference tabs. Details and open rulings for each: `roadmap-phases-3-7.md`.
