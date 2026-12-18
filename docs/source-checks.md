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
