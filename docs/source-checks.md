# Source checks (2026-12-18)

Sources searched: Ramal_Shastra_Notes_Final.docx (all paragraphs and tables), Final Ramal book 09.10.2026.pdf
(English text layer plus Hindi OCR of pp. 2-141 and 270-349), Ramal-jyotish.pdf (all 22 pages, Hindi OCR),
Ramal_Jyotish_Sangraha English workbook (Second Chapter and Prediction rules sheets).

## 1. Which house's Sthir figure triggers Sthan Bali
All sources agree: the **queried house** (the house the question relates to).
- Notes 2.2.2 and 2.4 rule 7: "the native Sthir Kundali Shakal of the queried house itself".
- Ramal-jyotish p. 6: "प्रश्न जिस स्थान से सम्बंधित है, उस स्थान का शकल (मेल किया हुआ) आता है तो ... जबाब हाँ" (if the merged
  figure is the figure of the house the question relates to, the answer is Yes, Agam or Nirgam).
- Final book p. 323 worked example: siblings' happiness, H1 + H3; Kabzatul Kharij (Sthir #3) coming = Sthan Bali.
No source gives a multi-house example. For section 3.4 scenarios the queried house is the table's "Primary House"
column (e.g. H7 + H12 + H1 for a husband's release is checked against House 12). This is what the engine already did;
an earlier summary that said "the first house in the formula" was wrong. Tests: witness.test.ts.

(The Final book p. 271 and notes 2.6 also use "Sthan Bali" for a different idea, elemental strength of a figure in a
house of a friendly element. That is informational and does not change Yes/No.)

## 2. Witness houses 13-16: Agam or Nirgam?
Neither. No source frames a witness house as an Agam/Nirgam question.
- Notes 9.1: "Ramal has 12 functional topic houses ... you first calculate your primary Yes/No answer (+1 method) and
  then inspect the corresponding Sakshi House to measure the intensity and stability of that result"; "If auspicious,
  positive result is rock-solid; if inauspicious, shaky/average".
- Final book pp. 71-80 and Ramal-jyotish p. 1: House 13 helps evaluate 1, 5, 9; House 14 confirms truth/falsehood and
  completion for 2, 6, 10 ("Ramal Darpan"); House 15 decides the effect for 3, 7, 11 ("Ramal Tula"); House 16 covers
  completion, peace and loss for 4, 8, 12.
Change made (owner ruling 2026-12-18, "do as per notes"): a direct read of House 13-16 shows the notes' grade
instead of Yes/No. Own Sthir figure (Sthan Bali) or auspicious = "Rock-solid"; inauspicious = "Shaky / average";
moderate (#4 Jamaat, #15 Ijtima) = "Average" (the notes grade only auspicious and inauspicious figures; a moderate
figure is not auspicious, so it is not rock-solid). Witness houses reached by chaining with + House 1 keep the standard
Agam/Nirgam test. Mirrored in oracle.py (auspiciousness taken from its own parse of the notes); exhaustive run:
4,063,232 cases, 0 mismatches.

## 3. Found on the way: Amavasya vs Purnima labels conflict
- Notes 2.4: all 4 Bindus (Tariq) = Amavasya, all 4 Rekhas (Jamaat) = Purnima (the House 15 question 3 text follows this).
- Notes 11.x (three mandatory checks) and Final book p. 98: Jamaat = Amavasya, Tariq = Purnima.
Both block the reading, so only the label is affected. **Owner ruling 2026-12-18: follow the Final Ramal book** --
Jamaat = Amavasya, Tariq = Purnima (`engines/ban.ts`, used by the ban notice, the trace and the House 15 timing filter).
## 4. Colour, deity, today / New Year, comparison, bracketing (2026-12-18)
Owner request: build the partly-defined procedures completely from the books. The notes turned out to contain the
tables themselves (the "Classical Prashna Samooh Rules" Q&A in each house section), so the notes are used first and
the Final Ramal book only where the notes are silent. Data: `src/lib/data/book-lookups.ts`.

| Procedure | House read | Notes | Final book | Gaps and decisions |
|---|---|---|---|---|
| Lucky colour (H11.16) | House 11 | 7.3.6 Q3, figures 1-14 | p. 347, all 16 | Ijjatma = green, Tarikh = white from the book. Book's 4th entry is printed "Bayaz"; by position it is Jamaat (notes: green). |
| Deity (H9.4) | House 5 | 5.2.7 Q14, 15 figures | pp. 330-331 | Both sources read House 5, not House 9. Notes skip Utpatul Kharij; the book's line in that position (between Nusratul Dakhil and Naki) names Hanumanji but is labelled Utpatul Dakhil, and Utpatul Dakhil appears again on p. 331 as Devi. App: Utpatul Kharij = Hanuman (book, by position); Utpatul Dakhil = Devi or Hanuman (notes). Family tradition first (both sources). |
| Today (H9.9) | H9 + H1 | 5.3.6 Q8 | p. 341 | Same 15 lines in both. Both lists go Kabjatul Kharij, Jamaat, Ukla: no line for Farha. The app shows it as a source gap. The Jamaat line ("happiness from children") is kept on Jamaat as printed in both. Ramal-jyotish p. 17 (H1 + H11, auspicious = gain) not used. |
| New Year (H9.9) | H1 + H9 | 5.3.6 Q9 | p. 341 | Identical: 8 figures very good, Jamaat / Ijjatma average, others not as wished. |
| Comparison (H2.3, H2.45, H10.3) | question formula | none | none | No rule in the notes, the Final book or the OCR of Ramal-jyotish. DERIVED: one cast per option (books cast a second chart for a second question: notes 5.2.7 Q13, Final book p. 330); Yes beats No, then Sthir auspiciousness, then the notes' superiority Rank (1 = highest). |
| Bracketing (H5.9, 5.21, 5.22) | House 5 direct | 5.2.3 item 2 | -- | Line = Yes. The notes' narrowing (241, 245, 248) is implemented as halving between the highest Yes and the lowest No. |
| DOB (H5.17) | House 5 direct | 5.2.3 item 3 | -- | The notes' tie-break example ("Card 9 outranks 8 & 15") does not fit the Rank column alone (ranks 7, 6, 8); it fits auspiciousness first (Bayaz extremely auspicious, Ijjatma moderate, Humra moderately inauspicious), so ties use auspiciousness, then rank. |

## 5. Judgement Library items 16 and 26 (2026-12-18)
Both were `NEEDS_CONFIRMATION`. The notes and the Final book state each rule in the same words, so both now follow
them (`SOURCE_DIRECT`) and the Ramal-jyotish methods are dropped.

| Item | Notes | Final book | Rule | Gaps |
|---|---|---|---|---|
| 16 Number of children | 5.2.7 Q2 | p. 327 | (H1 + H7) + H5; Sun 2, Venus 3, Mercury 2, Moon 3, Saturn 1, Jupiter 3, Mars 2; only if House 5 promises children (Q1) | No count for Rahu (Utpatul Kharij) or Ketu (Kabjatul Kharij). Book prints Moon as "31" (misprint of "3।"). |
| 26 Thief insider or outsider | House 7 Q11 | p. 336 | (H8 + H12) + (H15 + H14); read the house that holds the result; if none, its Sthir house | Neither lists Houses 9 and 10; the app reads the next house holding the figure, else "No reading in the sources". |

Ramal-jyotish p. 15 (item 16) used a different method and different counts (Sun 4, Moon 5, Venus 6); p. 16 (item 26)
is a tattva count that always totals 64. Both are superseded by the notes.

## 6. Classical Prashna Samooh rules, notes vs Final book (Phase 3, 2026-12-18)
All 101 rules (notes x.y.6 / x.y.7) were read on the Final book's page images, pp. 318-349. The figure lists agree for
every rule except where the book prints a partial or missing name. Each rule's `check` field in
`src/lib/data/house-rules.ts` gives the page and the finding; the app shows it under every rule.

Differences found (the notes are followed in every case):
- 1.4 lucky day: the book prints Venus's remainder as a second "3"; the notes give 5.
- 2.8, 7.3, 9.5: the book prints "Nusratul" alone; the notes read Nusratul Dakhil.
- 7.6 divorce: the book drops the second house ("1 and [ ] house"); the notes read the 7th.
- 10.3 government approval: the book reads H1 + H3; the notes add "[or 10th]" (app shows both).
- 11.4 help: the book says "other figures" give a friend; the notes say "other auspicious figures".
- 9.4 gemstone: the book lists Utpatul Kharij twice (Pukhraj, then Gomed); the notes give both.
- 7.2 second marriage (man): both print "(1) + (2)"; possibly (1) + (12) (pending, decisions-pending item 11).

An automated test (`engines/__tests__/house-rules.test.ts`) checks that every figure named in each rule's notes text
is in the encoded lists and that the lists name no other figure.

## 7. Strength layer: notes chapter 2 and 11.8 vs Final book (Phase 4, 2026-12-18)
Tables in `src/lib/data/strength-tables.ts`; engine `src/lib/engines/strength.ts`.

- **Element relations** (notes 2.5, 2.6, 2.6.2; book p. 316): agree. Fire-Air friends, Water-Earth friends, Fire-Water
  and Earth-Air enemies, Fire-Earth and Water-Air moderate. Notes table 2.5 has a typo (row 2 labelled Water instead
  of Air); 2.6.2 is clean and is used.
- **Element of each house**: two schemes. Notes 2.6 and the 2.11 master table: Fire 1, 3, 10, 12; Air 5, 8, 14, 15;
  Water 9, 11, 13, 16; Earth 2, 4, 6, 7 (each house takes its own Sthir figure's element). Notes 2.6.2 worked example
  and book p. 316: houses by trikona, Fire 1, 5, 9, 13; Water 3, 7, 11, 15; Earth 4, 8, 12, 16. Ruling 2026-12-21 (the book is
  authentic): the app uses the book's trikona scheme only; the notes' 2.6 / 2.11 scheme is no longer shown (decisions-pending item 38).
- **Figure elements** (notes 2.6.1 = book p. 315): agree with the Sthir Kundali data.
- **Avdah life status** (notes 2.7 = book p. 272): agree on all 16. Result row: the book's p. 272 prints position 9
  (Ukla) as auspicious, but the book's own Sthir Kundali on p. 97 gives Ukla as "ati ashubh" (extremely inauspicious),
  as do the notes; p. 272 is a misprint and inauspicious is used (owner pointed to p. 97, 2026-12-18).
- Found on p. 97: the book's Sthir Kundali gives Tarikh (#16) the Air element, while its own p. 315 and the notes put
  Tarikh in Water. Ruling 2026-12-21: the printed Sthir Kundali (book p. 97 and Ramal-jyotish p. 4 agree) wins, so the app now uses Air.
- **Avdah friend / enemy / neutral** (notes 2.9 vs book p. 279, read at high resolution): three cells differ. Friend of
  7: book 00-0, notes 0--0. Friend of 8: book --00, notes -000. Neutral of 4: book -00-, notes -000. The book is used
  (ruling 2026-12-21, decisions-pending item 39).
- **Mukabil Drishti** (notes 2.12, 2.12.1 = book p. 316): agree; the 7th house from a house (1-7, 2-8 ... 6-12).
- **Takrarikaran** (notes 3.0 = book p. 316): agree.
- **Dhuank** (notes 11.8): no book counterpart found. Sopan Chakra (2.8, 11.8): the notes give the ladder but no rule
  that can be computed; not used in the strength card (decisions-pending item 18).

## 8. Quick methods and Vijadah timing (Phase 5, 2026-12-18)
Data: `src/lib/data/quick-methods.ts`, generated by `scripts/extract-quick-methods.py`.

- **Vijadah row time chart** (notes 2.10): all 256 values match the Final book p. 277. Face order and the step pattern
  (row starts 1, 2, 4, 7, 11 ... 121; +1 per column) are checked by a test.
- **First figure alone, Chakravali, numerology** (notes 11.9-11.11): not found in the Final book's OCR'd pages; the
  notes are the only source. The notes' worked examples (32 -> Wednesday; 9 + 5 + 4 + 9 -> remainder 9) are tests.
  The notes' 11.9 heading for figure 10 (Nusratul Kharij) is missing; its text is in place and is read as figure 10.
  The yantras come from the notes' Figure 11.9 image; each is a 1-9 magic square (checked).
- **Ramal Shodashi chart** (Trifala Ramal workbook and PDF): every row of the vowel chart is the first row rotated by
  one (checked); figure symbols in the workbook are written bottom to top and match the app's figures when reversed
  (checked). Questions 6 and 7 are paired with their answers (owner agreed, item 20).
- **Chakravali lords**: notes 11.10 swaps Rahu and Ketu for Kabjatul Kharij / Utpatul Kharij; the owner ruled to follow
  the Final book p. 97 (Kabjatul Kharij Ketu, Utpatul Kharij Rahu).
