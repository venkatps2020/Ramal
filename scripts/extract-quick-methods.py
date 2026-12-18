#!/usr/bin/env python3
"""Extract the Phase 5 quick methods into src/lib/data/quick-methods.ts.

From Ramal_Shastra_Notes_Final.docx:
  - 11.9  Method A, first figure alone: Shakunavali and Prashnavali lines and the takeaway, for all 16 figures.
  - 11.10 Method B, Chakravali: ruling planet per figure (this section's own table) and the text per planet; the
          weekday / 5th-night table.
  - 11.11 Method C, Ramala numerology: the two-digit grid answers (11-55), and the 18 topic tables (remainders 1-9).
  - 2.10  Vijadah row time chart (16 faces x 16 places); 2.8 Sopan Chakra ladder (reference only).
From "Answers to the Vowel Letters - Trifala Ramal.xlsx" (Ramal Shodashi question chart, Trifala Ramal):
  - the 16 questions, the 16 x 16 vowel chart, and the answers for each vowel by figure (English lines only).
The four yantras are typed from the notes' Figure 11.9 image (word/media/image72.png).
"""
import json
import os
import re
import sys

import openpyxl

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..", "..")
OUT = os.path.join(HERE, "..", "src", "lib", "data", "quick-methods.ts")
DEV = re.compile(r"[\u0900-\u097F]")

src = open(os.path.join(HERE, "extract-house-pages.py")).read()
g = {"__file__": os.path.join(HERE, "extract-house-pages.py")}
exec(src[: src.index("HOUSE_SECTION =")], g)
B, T = g["BLOCKS"], g["TEXTS"]


def idx(prefix, start=0):
    for k in range(start, len(T)):
        if T[k].startswith(prefix):
            return k
    raise KeyError(prefix)


# ---------------------------------------------------------------- 11.9 first figure alone
a = idx("11.9 Method A")
b = idx("11.10 Method B")
first = {}
cur = None
mode = None
n = 0
for k in range(a + 1, b):
    blk = B[k]
    if blk["kind"] != "p":
        continue
    t = T[k]
    if re.match(r"^11\.9\.\d+ ", t) or (t == "The Shakunavali states:" and (cur is None or cur["takeaway"])):
        n += 1
        cur = {"shakunavali": [], "prashnavali": [], "takeaway": ""}
        first[n] = cur
        mode = "s" if t == "The Shakunavali states:" else None
        continue
    if cur is None:
        continue
    if t == "The Shakunavali states:":
        mode = "s"
    elif t == "The Prashnavali manifests:":
        mode = "p"
    elif t.startswith("Takeaway:"):
        cur["takeaway"] = t.replace("Takeaway:", "").strip()
        mode = None
    elif mode == "s":
        cur["shakunavali"].append(t)
    elif mode == "p":
        cur["prashnavali"].append(t)
assert sorted(first) == list(range(1, 17)), sorted(first)
for i, f in first.items():
    assert f["shakunavali"] and f["prashnavali"] and f["takeaway"], i
conflict_rule = next(" ".join(B[k]["paras"]) for k in range(a, b) if B[k]["kind"] == "box" and "Shakunavali & Prashnavali Differ" in " ".join(B[k]["paras"]))

# ---------------------------------------------------------------- 11.10 Chakravali
c = idx("11.11 Method C")
lord_table = next(B[k] for k in range(b, c) if B[k]["kind"] == "table" and B[k]["rows"][0][0] == "No.")
chak_lord = {}
for r in lord_table["rows"][1:]:
    chak_lord[int(r[0])] = r[2]
    chak_lord[int(r[3])] = r[5]
assert len(chak_lord) == 16
planet_text = {}
for k in range(b, c):
    m = re.match(r"^11\.10\.\d+ \d+\. (?:The )?([A-Za-z]+(?: or [A-Za-z]+)?): Lord of the First Figure", T[k])
    if m:
        planet_text[m.group(1)] = T[k + 1]
assert len(planet_text) == 8, planet_text.keys()
timing_note = next(T[k] for k in range(b, c) if T[k].startswith("Considering the ruling planet's transit"))
fifth = next(B[k] for k in range(b, c) if B[k]["kind"] == "table" and B[k]["rows"][0][0].startswith("Day of the Week"))
fifth_day = {r[0]: r[1] for r in fifth["rows"][1:]}
transit_intro = next(T[k] for k in range(b, c) if T[k].startswith("The Chakravali system"))

# ---------------------------------------------------------------- 11.11 numerology
d = len(B)
grid_tbl = next(B[k] for k in range(c, d) if B[k]["kind"] == "table" and B[k]["rows"][0][:2] == ["No.", "Guidance / Answer"])
grid_ans = {}
for r in grid_tbl["rows"][1:]:
    for x, y in ((r[0], r[1]), (r[2], r[3])):
        if x.isdigit():
            grid_ans[int(x)] = y
assert len(grid_ans) == 25, len(grid_ans)
mantra = next(re.search(r"'([^']+)'", T[k]).group(1) for k in range(c, d) if "Mantra" in T[k] and "'" in T[k])
topics = []
for k in range(c, d):
    blk = B[k]
    if blk["kind"] == "table" and blk["rows"][0][0] == "Rem.":
        head = blk["rows"][0]
        for col in range(1, len(head)):
            name = re.sub(r"^\d+\.\s*", "", head[col])
            num = int(re.match(r"^(\d+)\.", head[col]).group(1))
            topics.append({"no": num, "topic": name, "answers": [blk["rows"][r][col] for r in range(1, 10)]})
topics.sort(key=lambda t: t["no"])
assert [t["no"] for t in topics] == list(range(1, 19)), [t["no"] for t in topics]

YANTRAS = [
    [[6, 1, 8], [7, 5, 3], [2, 9, 4]],
    [[4, 9, 2], [3, 5, 7], [8, 1, 6]],
    [[8, 3, 4], [1, 5, 9], [6, 7, 2]],
    [[4, 3, 8], [9, 5, 1], [2, 7, 6]],
]

# ---------------------------------------------------------------- 2.10 Vijadah
v = idx("2.10 Time Calculation")
vt = next(B[k] for k in range(v, v + 4) if B[k]["kind"] == "table")
faces = [h.split("\n")[-1].strip() for h in vt["rows"][0][1:]]
vijadah = [[int(x) for x in r[1:]] for r in vt["rows"][1:]]
assert len(faces) == 16 and len(vijadah) == 16 and all(len(r) == 16 for r in vijadah)

# ---------------------------------------------------------------- 2.8 Sopan Chakra (ladder), first cycle
sp = idx("2.8 Sopan Chakra")
st = next(B[k] for k in range(sp, sp + 4) if B[k]["kind"] == "table")
sopan = []
for r in st["rows"][1:5]:
    sopan.append({"element": r[0].split(" (")[0], "steps": [c.replace(" ", "").replace("—", "-") for c in r[1:]]})
assert [x["element"] for x in sopan] == ["Fire", "Air", "Water", "Earth"] and all(len(x["steps"]) == 8 for x in sopan)
assert [r[1:] for r in st["rows"][5:9]] == [r[1:] for r in st["rows"][1:5]], "cycle 2 should repeat cycle 1"

# ---------------------------------------------------------------- Ramal Shodashi (vowel workbook)
wb = openpyxl.load_workbook(os.path.join(ROOT, "Answers to the Vowel Letters - Trifala Ramal.xlsx"), read_only=True)
rows = list(wb.worksheets[0].iter_rows(values_only=True))
seq = {}  # sequence position -> (name, symbol top-to-bottom as printed)
questions = {}
chart = {}
for r in rows:
    if len(r) > 21 and r[19] is not None and str(r[19]).strip().isdigit():
        seq[int(r[19])] = (str(r[20]).split("\n")[-1].strip(), "".join("0" if s.strip() == "०" else "-" for s in str(r[21]).split("\n")))
    if r[0] is not None and str(r[0]).strip().isdigit() and r[1]:
        q = int(r[0])
        questions[q] = str(r[1]).split("\n")[-1].strip()
        chart[q] = [str(x).split("\n")[-1].strip().split("/")[0] for x in r[2:18]]
assert sorted(seq) == list(range(1, 17)) and sorted(questions) == list(range(1, 17))
# The workbook writes each symbol bottom to top; reversed it must equal the app's pattern for the named figure.
APP = {"0---": 1, "-0-0": 2, "0-0-": 3, "----": 4, "00-0": 5, "0--0": 6, "---0": 7, "-0--": 8, "--0-": 9, "00--": 10, "--00": 11, "000-": 12, "0-00": 13, "-000": 14, "-00-": 15, "0000": 16}
seq_id = {}
for pos, (name, sym) in seq.items():
    seq_id[pos] = APP[sym[::-1]]
assert sorted(seq_id.values()) == list(range(1, 17))
VOWELS = chart[1]
assert len(set(VOWELS)) == 16, VOWELS
for q in range(1, 17):
    assert chart[q] == VOWELS[q - 1 :] + VOWELS[: q - 1], q  # each row is the first row rotated
# Answer sheets: sheet order in the workbook = vowel order (Page 10 repeats Page 9 and is skipped).
sheet_idx = [1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 16, 17]
p9 = [r[3] for r in wb.worksheets[8].iter_rows(values_only=True)][2:]
p10 = [r[3] for r in wb.worksheets[9].iter_rows(values_only=True)][2:]
assert p9 == p10, "Page 10 should repeat Page 9"
answers = {}
for vi, si in enumerate(sheet_idx):
    ws = wb.worksheets[si]
    body = [r for r in ws.iter_rows(values_only=True) if any(x is not None for x in r)][2:18]
    assert len(body) == 16, (si, len(body))
    row = {}
    for pos, r in enumerate(body, start=1):
        eng = str(r[3]).split("\n")[-1].strip()
        assert not DEV.search(eng), (si, pos, eng)
        row[seq_id[pos]] = eng
    answers[VOWELS[vi]] = row
for q, t in questions.items():
    assert not DEV.search(t), (q, t)

data = {
    "first": first,
    "conflictRule": conflict_rule,
    "chakravaliLord": chak_lord,
    "chakravaliIntro": transit_intro,
    "planetText": planet_text,
    "timingNote": timing_note,
    "fifthDay": fifth_day,
    "mantra": mantra,
    "gridAnswers": grid_ans,
    "topics": topics,
    "yantras": YANTRAS,
    "sopan": sopan,
    "vijadahFaces": faces,
    "vijadah": vijadah,
    "shodashi": {"questions": questions, "vowels": VOWELS, "sequence": [seq_id[p] for p in range(1, 17)], "answers": answers},
}
blob = json.dumps(data, ensure_ascii=False, indent=1)
assert not DEV.search(blob), DEV.search(blob)
with open(OUT, "w") as f:
    f.write("// Quick methods (Phase 5). Generated by scripts/extract-quick-methods.py from Ramal_Shastra_Notes_Final.docx\n")
    f.write("// (sections 11.9-11.11, 2.10) and \"Answers to the Vowel Letters - Trifala Ramal.xlsx\". Do not hand-edit.\n")
    f.write('import type { QuickMethodsData } from "@/lib/types/quick-methods";\n')
    f.write("export const QUICK: QuickMethodsData = " + blob + ";\n")
print("first figure 16, grid", len(grid_ans), "topics", len(topics), "vijadah 16x16, shodashi 16 questions x 16 vowels ->", os.path.relpath(OUT))
