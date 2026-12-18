# Prastar answers vs the Hindi scan (checked 2026-12-18)

Source of the English: `Ramal_Jyotish_Sangraha_Pages_1_to_263_English-Final.xlsx` (128 Prastars x 31 answers).
Hindi sources: the scan `Ramal Jyotis Sangraha.pdf` (images only; each PDF page is a two-page spread, the left half
holds Q16-31 of one Prastar and the right half Q1-15 of the next) and the typeset Hindi edition inside
`Final Ramal book 09.10.2026.pdf` (pages 142-269, one Prastar per page = 141 + Prastar number; extractable text
with ASCII digits intact).

## Method
1. Automatic: every number in each English answer was compared with every number in the matching Hindi answer from
   the typeset edition (3,904 answers compared; 5 pages did not parse fully, so ~60 answers were skipped).
   3,859 agreed exactly; 45 were flagged.
2. The 45 flags were read by hand. Most are parsing noise (page footers, fractions "3 1/2" vs "3½", Hindi number
   words vs English digits, a row-order quirk on Prastar 86 where the scan itself prints the rows in a different order
   from the question numbers and the English follows the topic). About 15 needed a look at the scan.
3. Scan page images were read directly for the disputed answers.

## Corrected (confirmed on the scan) -- `scripts/data/prastar-corrections.json`, applied by `extract-sangraha.py`
| Prastar / Q | English was | Scan says |
|---|---|---|
| 6 / 15 (runaway) | 1 month and 30 days | 1 month 20 days |
| 92 / 20 (thief) | after 30 days | after 36 days |
| 95 / 15 (runaway) | "within a few days ... some months" | not in 2 months 6 days, then after 3 months |
| 96 / 18 (missing person) | "within 2 months" | 2 months [4] days (the digit sits in the binding; 4 is from the typeset edition) |

## Second pass: the typeset edition's page images were read directly (Final book pages 187, 197, 198, 219, 221, 227, 237)
Applied (typeset digits clearly legible; the scan's digit is hidden in the binding):
| Prastar / Q | English was | Typeset Hindi |
|---|---|---|
| 46 / 21 (debt) | repaid after 4 months | 6 months |
| 80 / 18 (missing person) | news within 10 days | within 71 days |
| 57 / 26 (annual forecast) | stray "3 [?]" before "livestock" | no number: livestock abundant, meat cheap |

Confirmed already right: Prastar 96 Q18 (typeset page 237 clearly reads "2 माह 4 दिन"); Prastar 56 Q20 (scan edge shows "4 माह").

**Prastar 78 / 20 (thief)**: English said "4 months and 11 days"; typeset p.219 prints "4 माह 6-दिन". The owner
ruled 4 months 6 days (2026-12-18); the source workbook now already reads "4 months and 6 days", so no override entry is needed.

**Prastar 86**: the book itself (scan p.179 and typeset p.227) prints rows 18-22 in the order Victory, Thief, Debt,
Dream, Missing person, i.e. the missing-person row sits last instead of at 18. Labels match their content in the Hindi.
The English follows the topics (Q18 missing person 107 days, Q19 victory, Q20 thief, Q21 debt, Q22 dream), which is
correct. No change needed.

The five typeset pages that did not parse (Prastars 1, 21, 26, 45, 113) were checked at page level: no number in the
English is missing from the Hindi and no extra number appears in the English.

## Third pass: wording check of the non-numeric answers (2026-12-18)
Method: (a) the typeset edition was OCR'd (Tesseract, Hindi model, table lines removed) for 128 pages; (b) a random
seeded sample of 70 aligned answers was read by hand against the English; (c) automatic, row-by-row checks on the
typeset text for all 3,904 aligned answers: weekday names, benefit/no-benefit polarity, and loss/ruin vs profit.
Results:
- Sample of 70: 69 faithful (minor softening only, e.g. "inauspicious" rendered "extremely inauspicious"); 1 real error.
- Weekday check: every other flag was an extraction artefact; 1 real error (below).
- Polarity check ("no benefit" / "benefit"): all 20 flags were regex misses; the English matched the Hindi.
- Two further real errors found and fixed (both verified on the typeset page images):
  | Prastar / Q | English was | Hindi |
  |---|---|---|
  | 18 / 25 (mother) | "...and there will be no one else" | "...and there will be no benefit" |
  | 54 / 10 (lover) | met by Wednesday night | met by Sunday |
Residual risk: automatic checks cover numbers, weekdays and benefit/loss polarity only; a sample error rate of about
1 in 70 suggests a small number of other wording slips (a few dozen at most) remain in answers that this method cannot
see. A full read of all 3,968 answers against the Hindi has not been done.

## Not verified
- Meaning of the 3,800+ answers that contain no numbers: the check was numeric only (no Hindi OCR is installed).
- The wording of answers that contain no numbers (only numbers were compared automatically).
- Figures (the three glyphs at the top of each Prastar) were not compared with the scan; the workbook's own Master
  index and the engine's Place 13 + Place 14 = Place 15 rule agree with them.
