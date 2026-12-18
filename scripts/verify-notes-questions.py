#!/usr/bin/env python3
"""Independent check of src/lib/data/notes-questions.ts against the docx.

Uses a different read path from extract-notes.py: the flat paragraph stream (empty cells dropped, records read as
consecutive 4-line groups) instead of cell-accurate table parsing. Compares all 800 rows field by field.
"""
import json, os, re, sys
import notes_lib as nl

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
s = open(os.path.join(ROOT, "src", "lib", "data", "notes-questions.ts")).read()
Q = json.loads(s[s.index("= [") + 2 : s.rindex("];") + 1])
_, paras = nl.load()
heads = [i for i, p in enumerate(paras) if re.match(r"(\d\.\d\.\d) Complete Consultation Question Bank|9\.4\.\d House", p)]
heads.append(len(paras))
ind = []
for a, b in zip(heads, heads[1:]):
    i = a
    while i < b and not (paras[i] == "1" and i + 1 < b and not paras[i + 1].isdigit()):
        i += 1
    n = 1
    while i + 3 < b and paras[i] == str(n):
        ind.append((paras[a], n, paras[i + 1], paras[i + 2], paras[i + 3]))
        i += 4
        n += 1
assert len(ind) == 800, len(ind)
bad = 0
for q, (_, n, topic, question, rule) in zip(Q, ind):
    if (q["no"], q["topic"], q["question"], q["rule"]) != (n, topic, question, rule):
        bad += 1
        print("MISMATCH", q["house"], q["no"])
print("800 rows compared; mismatches:", bad)
sys.exit(1 if bad else 0)
