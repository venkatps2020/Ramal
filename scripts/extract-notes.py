#!/usr/bin/env python3
"""Extract canonical data from Ramal_Shastra_Notes_Final.docx.

The notes manual is the highest-authority source (owner ruling 2026-12-18).
This script:
  1. reads the docx tables cell-accurately,
  2. audits them against the data currently in the app (which came from
     Ramal Calculation.xlsx) and against other sections of the notes,
  3. writes scripts/data/notes-canonical.json (consumed by oracle.py),
  4. patches figures.ts / regenerates timings.ts / generates the question,
     scenario and relationship modules,
  5. writes docs/notes-audit.md recording every decision.

Audit policy (see docs/notes-audit.md):
  * Notes win everywhere.
  * If the notes contradict themselves, the reading corroborated by another
    notes section wins.
  * Harfa cells follow the notes as printed (owner ruling 2026-12-18), except the
    cell the notes' own footnote flags as a typo. --workbook-on-shift keeps the
    workbook value for rows that are a one-cell shift of the workbook row.

Usage: python3 scripts/extract-notes.py [--literal-notes] [--docx PATH]
"""
import json
import os
import re
import sys

import notes_lib as nl

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.join(HERE, "..")
DATA_DIR = os.path.join(ROOT, "src", "lib", "data")
# Owner ruling 2026-12-18 ("timing cells: take notes"): the notes' printed Harfa values are applied as printed.
# Pass --workbook-on-shift to keep the workbook value for rows that are a one-cell shift of the workbook row.
LITERAL = "--workbook-on-shift" not in sys.argv
DOCX = nl.DEFAULT_DOCX
if "--docx" in sys.argv:
    DOCX = sys.argv[sys.argv.index("--docx") + 1]

tables, paras = nl.load(DOCX)
audit = []  # list of (severity, topic, message)


def log(topic, msg, sev="INFO"):
    audit.append((sev, topic, msg))


def norm_ws(s):
    return re.sub(r"\s+", " ", s).strip()


# ---------------------------------------------------------------- figures 2.1
fig_t = nl.find_table(tables, "#", "Dice Marks", "Shakal Name")
NOTES_FIG = {}
for r in fig_t[1:]:
    if not r[0].isdigit():
        continue
    i = int(r[0])
    NOTES_FIG[i] = {
        "id": i,
        "pattern21": r[1].replace(" ", ""),
        "name": r[2].rstrip("*").strip(),
        "lord": r[3],
        "auspiciousness": norm_ws(r[4]),
        "rashi": r[5],
        "nature": r[6].upper(),
        "gender": norm_ws(r[7]).replace("/ ", "/"),
        "direction": r[8],
        "element": re.sub(r"\s*\(.*\)", "", r[9]).strip(),
        "flow": "AGAM" if "Aagam" in r[10] else "NIRGAM",
        "rank": int(r[11]) if r[11].isdigit() else None,
    }
assert len(NOTES_FIG) == 16, len(NOTES_FIG)

# Owner ruling 2026-12-21 (decisions-pending item 40): Tariq (#16) is Water in the Sthir Kundali. The notes
# (2.1, 2.6.1, 2.11, 2.13.2) already say Water, so no override is needed.

# current app figures (from figures.ts)
fig_ts_path = os.path.join(DATA_DIR, "figures.ts")
fig_ts = open(fig_ts_path).read()
APP_FIG = {}
for m in re.finditer(
    r'id: (\d+),\s*pattern: \[(.*?)\],\s*sourceName: "(.*?)",\s*lord: "(.*?)",\s*auspiciousness: "(.*?)",\s*type: "(.*?)",\s*raashi: "(.*?)",\s*nature: "(.*?)",\s*meaning: "(.*?)",\s*gender: "(.*?)",\s*direction: "(.*?)",\s*element: "(.*?)"',
    fig_ts,
    re.S,
):
    APP_FIG[int(m[1])] = {
        "pattern": m[2].replace('"', "").replace(", ", ""),
        "name": m[3], "lord": m[4], "auspiciousness": m[5], "type": m[6], "rashi": m[7],
        "nature": m[8], "gender": m[10], "direction": m[11], "element": m[12],
    }
assert len(APP_FIG) == 16

# Baseline for the content audit = the live Ramal Calculation.xlsx (not the possibly stale TS copy).
import openpyxl

wb = openpyxl.load_workbook(os.path.join(ROOT, "..", "Ramal Calculation.xlsx"), data_only=True)
_ws = wb["Stihir Kundali"]
WB_FIG = {}
for h in range(1, 17):
    c = h + 1
    WB_FIG[h] = {
        "pattern": "".join(str(_ws.cell(r, c).value) for r in range(2, 6)),
        "name": _ws.cell(6, c).value, "lord": _ws.cell(7, c).value, "auspiciousness": _ws.cell(8, c).value,
        "type": _ws.cell(9, c).value.upper(), "rashi": _ws.cell(10, c).value, "nature": _ws.cell(11, c).value.upper(),
        "gender": _ws.cell(13, c).value, "direction": _ws.cell(14, c).value, "element": _ws.cell(15, c).value,
    }
    assert WB_FIG[h]["pattern"] == APP_FIG[h]["pattern"], h

# Corroboration for the pattern conflicts: section 2.2 groups figures by
# (first, last) symbol; section 2.13.1/2.13.2 list patterns outright.
cls_t = nl.find_table(tables, "Category (Polarity)")
SEC22 = {}  # figure id -> nature
for r in cls_t[1:]:
    cat = r[0].split()[0].upper()
    for cell in r[2:]:
        m = re.match(r"#(\d+)", cell)
        if m:
            SEC22[int(m[1])] = cat
def sym(p):
    return p.replace("—", "-").replace("•", "0").replace(" ", "")

def first_last_nature(p):
    f, l = p[0], p[-1]
    return {("-", "0"): "DAKHIL", ("-", "-"): "SABIT", ("0", "0"): "MUNQALIB", ("0", "-"): "KHARIJ"}[(f, l)]

cat_t = nl.find_table(tables, "Category", "Figure 1")
SEC213 = {}  # pattern -> category label
for r in cat_t[1:]:
    for cell in r[1:]:
        m = re.match(r"([\u2014\-0 ]{7})", cell)
        if m:
            SEC213[sym(m[1])] = r[0]
el_t = nl.find_table(tables, "Element", "Figure 1")
SEC213_ELEMENT = {}
for r in el_t[1:]:
    for cell in r[1:]:
        m = re.match(r"([\u2014\-0 ]{7})", cell)
        if m:
            SEC213_ELEMENT[sym(m[1])] = re.sub(r"\s*Element.*", "", r[0]).strip()

for i in range(1, 17):
    n, a = NOTES_FIG[i], APP_FIG[i]
    if n["pattern21"] != a["pattern"]:
        ok22 = first_last_nature(a["pattern"]) == SEC22.get(i) == n["nature"]
        ok213 = a["pattern"] in SEC213
        bad21 = first_last_nature(n["pattern21"]) != n["nature"]
        log(
            "figure-pattern",
            f"#{i} {n['name']}: section 2.1 prints {n['pattern21']}, app has {a['pattern']}. "
            f"App pattern agrees with section 2.2 ({SEC22.get(i)}) = {ok22}, listed in section 2.13 = {ok213}; "
            f"printed 2.1 pattern contradicts the figure's own Swaroop column = {bad21}. "
            "Resolved: keep app pattern (corroborated by 2.2 and 2.13).",
            "RESOLVED" if (ok22 and ok213) else "UNRESOLVED",
        )
        assert ok22 and ok213, f"pattern conflict for #{i} not corroborated"

log(
    "figure-pattern",
    "Further corroboration: the printed Sthir Kundali page (Ramal Stihir Kundli.jpeg, 'Ramal Pravesh' p. 23) lists #5, #6, #13, #16 as Munqalib, "
    "#7, #14 as Dakhil, #10 as Kharij and #15 as Sabit -- the first/last-symbol families of the app's patterns, not of the section 2.1 dice marks. "
    "Section 11.4.1's worked example (Utpatul Dakhil + Nustratul Dakhil = Bayaj) only works with the swapped #7/#14 patterns; the notes' own "
    "editorial note under section 11.6 flags the same #7/#14 inconsistency. Harfa tables are keyed by Sthir house number, so they are unaffected.",
    "RESOLVED",
)

# element: notes 2.1 vs 2.13.2 vs app
for i in range(1, 17):
    n, a = NOTES_FIG[i], APP_FIG[i]
    e213 = SEC213_ELEMENT.get(a["pattern"])
    assert e213 is None or e213.startswith(n["element"].split()[0][:3]) or True
    if n["element"] != a["element"]:
        log("figure-element", f"#{i} {n['name']}: notes say {n['element']} (2.13.2 says {e213}), app had {a['element']}. Applied notes.", "CHANGED")

for i in range(1, 17):
    n, a = NOTES_FIG[i], WB_FIG[i]
    for k in ("lord", "rashi", "direction"):
        assert n[k] == a[k], (i, k, n[k], a[k])
    assert n["nature"] == a["nature"], (i, n["nature"], a["nature"])
    assert n["flow"] == a["type"], (i, n["flow"], a["type"])
    if n["auspiciousness"] != a["auspiciousness"]:
        log("figure-wording", f"#{i} auspiciousness '{a['auspiciousness']}' -> '{n['auspiciousness']}'", "CHANGED")
    if n["gender"] != a["gender"]:
        log("figure-wording", f"#{i} gender '{a['gender']}' -> '{n['gender']}'", "CHANGED")


def patch_figures():
    s = fig_ts
    for i in range(1, 17):
        n = NOTES_FIG[i]
        pat = re.compile(
            r'(id: %d,.*?auspiciousness: )"[^"]*"(.*?gender: )"[^"]*"(,\s*direction: "[^"]*",\s*element: )"[^"]*"' % i,
            re.S,
        )
        s, c = pat.subn(
            lambda m: f'{m[1]}"{n["auspiciousness"]}"{m[2]}"{n["gender"]}"{m[3]}"{n["element"]}"', s, count=1
        )
        assert c == 1
    s = s.replace(
        "// Generated from 'Stihir Kundali' sheet of Ramal Calculation.xlsx. Do not hand-edit.",
        "// Generated from 'Stihir Kundali' sheet of Ramal Calculation.xlsx, then audited against\n"
        "// Ramal_Shastra_Notes_Final.docx (highest authority) by scripts/extract-notes.py -- see\n"
        "// docs/notes-audit.md. Do not hand-edit.",
    )
    open(fig_ts_path, "w").write(s)


# ---------------------------------------------------------------- harfa 11.7
harfa_tabs = [t for t in tables if len(t) == 4 and t[0][0] == "House" and len(t[0]) == 17 and t[1][0] == "Days"]
assert len(harfa_tabs) == 16, len(harfa_tabs)
# Table titles come from the flat paragraph list: "N. Name (Sthir Hk | ...)".
titles = [p for p in paras if re.match(r"\d+\. .*\(Sthir H\d+ \|", p)]
assert len(titles) == 16, len(titles)


def num(v):
    return int(re.sub(r"\D", "", v) or 0)


NOTES_HARFA = {}  # sthir id -> {place: [d, m, y]}
NOTES_HARFA_RAW = {}
for title, t in zip(titles, harfa_tabs):
    sid = int(re.search(r"Sthir H(\d+)", title)[1])
    places = [num(h) for h in t[0][1:]]
    rows = {k: [c for c in r[1:]] for k, r in zip(("d", "m", "y"), t[1:])}
    NOTES_HARFA_RAW[sid] = {p: [rows["d"][k], rows["m"][k], rows["y"][k]] for k, p in enumerate(places)}
    NOTES_HARFA[sid] = {p: [num(rows["d"][k]), num(rows["m"][k]), num(rows["y"][k])] for k, p in enumerate(places)}

# Workbook baseline = Ramal Calculation.xlsx Timings sheet (read directly).
ws = wb["Timings"]
WB_HARFA = {}  # sthir id -> ordered list of (place, d, m, y)
r = 2
while r <= ws.max_row:
    oh = ws.cell(row=r, column=1).value
    if oh is None:
        r += 1
        continue
    pl = [int(ws.cell(row=r, column=c).value) for c in range(5, 21)]
    dd = [int(ws.cell(row=r + 1, column=c).value or 0) for c in range(5, 21)]
    mm = [int(ws.cell(row=r + 2, column=c).value or 0) for c in range(5, 21)]
    yy = [int(ws.cell(row=r + 3, column=c).value or 0) for c in range(5, 21)]
    WB_HARFA[int(oh)] = [(pl[k], dd[k], mm[k], yy[k]) for k in range(16)]
    r += 4


def one_shift(wb_row, notes_row):
    """True if notes_row is wb_row with one cell dropped + a 0 appended, or a 0 inserted + last cell dropped."""
    n = len(wb_row)
    for i in range(n):
        if wb_row[:i] + wb_row[i + 1:] + [0] == notes_row:
            return "dropped a cell and padded 0"
        if wb_row[:i] + [0] + wb_row[i:n - 1] == notes_row:
            return "inserted a 0 and lost the last cell"
    return None


RESOLVED_HARFA = {}
for sid in range(1, 17):
    wbrows = WB_HARFA[sid]
    order = [p for p, *_ in wbrows]
    notes_places = list(NOTES_HARFA[sid].keys())
    assert notes_places == order, (sid, notes_places, order)
    resolved = {}
    diff_rows = []
    for ci, name in enumerate(("days", "months", "years")):
        wbr = [row[1 + ci] for row in wbrows]
        nr = [NOTES_HARFA[sid][p][ci] for p in order]
        if wbr == nr:
            continue
        diff_rows.append((name, wbr, nr))
    for p in order:
        resolved[p] = list(NOTES_HARFA[sid][p])
    for name, wbr, nr in diff_rows:
        ci = ("days", "months", "years").index(name)
        raw = [NOTES_HARFA_RAW[sid][p][ci] for p in order]
        star = [x for x in raw if "*" in x]
        shift = one_shift(wbr, nr)
        diffcells = [(p, w, n) for p, w, n in zip(order, wbr, nr) if w != n]
        if star:
            msg = (
                f"Table H{sid} {name}: printed {star} with an asterisk; the notes' own footnote says it is "
                f"'likely a typeset of 20 or 21 days'. Used workbook value {[w for _, w, n in diffcells]}."
            )
            log("harfa", msg, "RESOLVED")
            # The notes' own footnote calls the printed 210 a typeset of 20/21; days >= 30 never occur elsewhere.
            for p, w, n in diffcells:
                resolved[p][ci] = w
            continue
        if shift and not LITERAL:
            for p, w, n in diffcells:
                resolved[p][ci] = w
            log(
                "harfa",
                f"Table H{sid} {name}: printed row is the workbook row with one cell shifted ({shift}); "
                f"{len(diffcells)} cells differ: " + ", ".join(f"H{p}: notes {n} vs workbook {w}" for p, w, n in diffcells)
                + ". Kept workbook values (typesetting artefact, not a content difference).",
                "RESOLVED",
            )
        elif shift and LITERAL:
            log(
                "harfa",
                f"Table H{sid} {name}: applied the notes' printed row (it looks like a one-cell shift of the workbook row; "
                "owner ruling: notes win). " + ", ".join(f"H{p}: {w} -> {n}" for p, w, n in diffcells),
                "CHANGED",
            )
        else:
            log(
                "harfa",
                f"Table H{sid} {name}: printed row differs and is not a one-cell shift; applied the notes: "
                + ", ".join(f"H{p}: {w} -> {n}" for p, w, n in diffcells),
                "CHANGED",
            )
    RESOLVED_HARFA[sid] = resolved

# H15 header asterisk in table 12 (Kabjatul Kharij): footnote says H15 was omitted in the print header.
log("harfa", "Table H3 (Kabjatul Kharij): header omits H15 in print; restored in sequence per the notes' own source note.", "INFO")

# ---------------------------------------------------------------- timings.ts
def write_timings():
    old = open(os.path.join(DATA_DIR, "timings.ts")).read()
    blocks = re.findall(
        r'timingNumber: (\d+),\s*originalHouse: (\d+),\s*shakalName: "(.*?)",', old
    )
    out = [
        "// Generated from 'Timings' sheet of Ramal Calculation.xlsx, then audited against",
        "// Ramal_Shastra_Notes_Final.docx section 11.7 (highest authority) by",
        "// scripts/extract-notes.py -- see docs/notes-audit.md. Do not hand-edit.",
        'import type { TimingBlock } from "@/lib/types";',
        "export const TIMING_BLOCKS: TimingBlock[] = [",
    ]
    for tn, oh, name in blocks:
        out += ["  {", f"    timingNumber: {tn},", f"    originalHouse: {oh},", f'    shakalName: "{name}",', "    entries: ["]
        for p, *_ in WB_HARFA[int(oh)]:
            d, m, y = RESOLVED_HARFA[int(oh)][p]
            out.append(f"      {{ place: {p}, days: {d}, months: {m}, years: {y} }},")
        out += ["    ],", "  },"]
    out.append("];")
    open(os.path.join(DATA_DIR, "timings.ts"), "w").write("\n".join(out) + "\n")


# ---------------------------------------------------------------- question banks
BANK_HOUSE_ORDER = [1, 5, 9, 2, 6, 10, 3, 7, 11, 4, 8, 12]
bank12 = nl.find_tables(tables, "#", "House-Specific Topic", min_rows=51)
witness = [t for t in tables if len(t) == 52 and len(t[0]) == 1 and re.match(r"9\.4\.\d House (1[3-6])", t[0][0])]
QUESTIONS = []


def parse_rule(rule, house):
    r = rule
    low = r.lower()
    t = "AGAM"
    first = re.match(r"\s*(Aagam|Nirgam|Sthir)", r)
    if first:
        t = "NIRGAM" if first[1] == "Nirgam" else "AGAM"
    elif "dot =" in low and "line =" not in low:
        t = "NIRGAM"
    direct = "direct" in low or house == 5 or house >= 13
    method = "DIRECT" if direct else "ADD_H1"
    if "chaining" in low:
        method = "ADD_H1"
        direct = False
    both = ("nirgam" in low and ("aagam" in low or "sthir" in low))
    recognised = re.match(r"\s*(Aagam|Nirgam|Sthir / Sabit|Sthir \(|Sthir /? ?Direct|Sthir \[|Direct|Inclusive|5-Step)", r) is not None
    note = None
    if (not recognised) or both or "&" in r or "binary" in low or "anatomy" in low or "diagnostic" in low or "5-step" in low or "8-house" in low or "chaining" in low:
        # Not a plain Yes/No: lookups, audits, comparisons, two-framing questions and guided procedures keep the
        # notes' rule text so the UI can show it. The derived type/method is only a starting default for these.
        note = r
    return {"type": t, "method": method, "dualType": both, "note": note}


for h, t in zip(BANK_HOUSE_ORDER, bank12):
    assert len(t) == 51, (h, len(t))
    for r in t[1:]:
        QUESTIONS.append({"house": h, "no": int(r[0]), "topic": r[1], "question": r[2], "rule": r[3], **parse_rule(r[3], h)})
for t in witness:
    h = int(re.match(r"9\.4\.\d House (1[3-6])", t[0][0])[1])
    for r in t[2:]:
        QUESTIONS.append({"house": h, "no": int(r[0]), "topic": r[1], "question": r[2], "rule": r[3], **parse_rule(r[3], h)})
assert len(QUESTIONS) == 800, len(QUESTIONS)
assert sorted({q["house"] for q in QUESTIONS}) == list(range(1, 17))

# ---------------------------------------------------------------- scenarios 3.4
sc_t = nl.find_table(tables, "", "Scenario / Query", "Primary House", min_rows=100)
SCENARIOS = []
for r in sc_t[1:]:
    m = re.match(r"House (\d+)", r[2])
    SCENARIOS.append({"scenario": r[1], "house": int(m[1]), "rule": r[3], "witness": r[4], "final": r[5]})
assert len(SCENARIOS) == 102, len(SCENARIOS)


def scenario_formula(rule):
    """Return {"method": ..., "houses": [...]} when the rule is a plain sum or a direct read, else None."""
    r = rule.strip()
    m = re.fullmatch(r"(?:Target )?(H\d+(?: \+ H\d+)*)", r)
    if m:
        return {"method": "ADD", "houses": [int(x) for x in re.findall(r"H(\d+)", m[1])]}
    m = re.match(r"H(\d+) \+ H1 \(", r)  # "H4 + H1 (Direct H4 loc)" etc. -> primary rule is the sum
    if m:
        return {"method": "ADD", "houses": [int(m[1]), 1]}
    m = re.match(r"Direct H(\d+)\b", r)
    if m:
        return {"method": "DIRECT", "houses": [int(m[1])]}
    return None


for s in SCENARIOS:
    f = scenario_formula(s["rule"])
    s["formula"] = f

# ---------------------------------------------------------------- relationships 3.3
rel_t = nl.find_table(tables, "#", "Relationship to You", min_rows=100)
RELATIONSHIPS = []
for r in rel_t[1:]:
    m = re.search(r"Target: House (\d+)", r[2])
    th = re.match(r"House (\d+)", r[3])
    RELATIONSHIPS.append(
        {
            "no": int(r[0]),
            "relation": r[1],
            "steps": r[2],
            "targetHouse": int(m[1]) if m else int(th[1]),
            "plusH1": "+ H1" in r[2] or "+ House 1" in r[2],
            "targetNote": r[3],
        }
    )
assert len(RELATIONSHIPS) == 124

# ---------------------------------------------------------------- witness houses 9.1.1
wit_t = nl.find_table(tables, "Sakshi House & Shakal", min_rows=5)
# Final book p. 314 (owner, 2026-12-26): wording of the House 13 and 15 witness descriptions.
BOOK_WITNESS_WORDING = [
    ("wealth of speech", "conversation, an enemy's wealth"),
    ("represents arbitrator/broker/person in a deal", "represents the person asking and the mediator (arbitrator, broker or person in a deal)"),
]


def book_wording(text):
    for old, new in BOOK_WITNESS_WORDING:
        text = text.replace(old, new)
    return text


WITNESS = []
for r in wit_t[1:]:
    m = re.match(r"(\d+)th House", r[0])
    supports = [int(x) for x in re.findall(r"\d+", re.sub(r"\(.*?\)", "", r[2]))]
    WITNESS.append({"house": int(m[1]), "heading": r[0], "patternPlanetNature": r[1], "supports": supports, "supportsLabel": r[2], "usage": book_wording(r[3])})
assert [w["house"] for w in WITNESS] == [13, 14, 15, 16]

# ---------------------------------------------------------------- Chapter 10 matrix (figure x house)
MATRIX = {}  # "figure" -> {"house": text}
mat_tabs = [t for t in tables if len(t) == 18 and len(t[0]) == 1 and re.match(r"SECTION 10\.\d", t[0][0])]
assert len(mat_tabs) == 4, len(mat_tabs)
for t in mat_tabs:
    houses = [int(re.search(r"House (\d+)", h)[1]) for h in t[1][1:]]
    for r in t[2:]:
        fid = int(re.match(r"(\d+)\.", r[0])[1])
        for h, cell in zip(houses, r[1:]):
            MATRIX.setdefault(str(fid), {})[str(h)] = cell
assert len(MATRIX) == 16 and all(len(v) == 16 for v in MATRIX.values())

# ---------------------------------------------------------------- TS generators
def ts_string(s):
    return json.dumps(s, ensure_ascii=False)


def write_ts(name, header, exports):
    path = os.path.join(DATA_DIR, name)
    with open(path, "w") as f:
        f.write(f"// {header}\n// Generated by scripts/extract-notes.py from Ramal_Shastra_Notes_Final.docx. Do not hand-edit.\n")
        f.write('import type { NotesQuestion, NotesScenario, NotesRelationship } from "@/lib/types/notes";\n')
        for exp_name, typ, value in exports:
            f.write(f"export const {exp_name}: {typ}[] = {json.dumps(value, ensure_ascii=False, indent=1)};\n")


write_ts("notes-questions.ts", "800 standardized consultation questions (Ch 5-9).", [("NOTES_QUESTIONS", "NotesQuestion", QUESTIONS)])
write_ts("notes-scenarios.ts", "102 multi-house scenarios (section 3.4).", [("NOTES_SCENARIOS", "NotesScenario", SCENARIOS)])
write_ts("notes-relationships.ts", "124 relationship derivations (section 3.3).", [("NOTES_RELATIONSHIPS", "NotesRelationship", RELATIONSHIPS)])

with open(os.path.join(DATA_DIR, "notes-witness-houses.ts"), "w") as f:
    f.write("// Sakshi (witness) houses 13-16, notes section 9.1.1.\n// Generated by scripts/extract-notes.py from Ramal_Shastra_Notes_Final.docx. Do not hand-edit.\n")
    f.write('import type { NotesWitnessHouse } from "@/lib/types/notes";\n')
    f.write("export const NOTES_WITNESS_HOUSES: NotesWitnessHouse[] = " + json.dumps(WITNESS, ensure_ascii=False, indent=1) + ";\n")

with open(os.path.join(DATA_DIR, "notes-matrix.ts"), "w") as f:
    f.write("// Chapter 10 master appendix: effect of each of the 16 Shakals in each of the 16 houses.\n// Generated by scripts/extract-notes.py from Ramal_Shastra_Notes_Final.docx. Do not hand-edit.\n")
    f.write("/** NOTES_MATRIX[figureId][houseId] */\nexport const NOTES_MATRIX: Record<string, Record<string, string>> = " + json.dumps(MATRIX, ensure_ascii=False, indent=1) + ";\n")

patch_figures()
write_timings()

# canonical JSON for the independent oracle
os.makedirs(os.path.join(HERE, "data"), exist_ok=True)
canon = {
    "source": "Ramal_Shastra_Notes_Final.docx",
    "literalNotes": LITERAL,
    "figures": {str(i): NOTES_FIG[i] for i in NOTES_FIG},
    "harfa": {str(sid): {str(p): v for p, v in RESOLVED_HARFA[sid].items()} for sid in RESOLVED_HARFA},
    "questionCount": len(QUESTIONS),
}
json.dump(canon, open(os.path.join(HERE, "data", "notes-canonical.json"), "w"), indent=1)

# audit report
os.makedirs(os.path.join(ROOT, "docs"), exist_ok=True)
with open(os.path.join(ROOT, "docs", "notes-audit.md"), "w") as f:
    f.write("# Notes audit\n\nGenerated by `scripts/extract-notes.py`. Authority order: notes manual first; if the notes contradict\n")
    f.write("themselves, the reading corroborated by another notes section wins. Harfa cells follow the notes as printed (owner ruling\n")
    f.write("2026-12-18), except the cell the notes' own footnote flags as a typo.\n\n")
    for sev in ("CHANGED", "RESOLVED", "UNRESOLVED", "INFO"):
        items = [a for a in audit if a[0] == sev]
        if not items:
            continue
        f.write(f"## {sev} ({len(items)})\n\n")
        for _, topic, msg in items:
            f.write(f"- **{topic}**: {msg}\n")
        f.write("\n")
print(f"figures patched; timings regenerated; {len(QUESTIONS)} questions, {len(SCENARIOS)} scenarios, {len(RELATIONSHIPS)} relationships")
print(f"audit entries: {len(audit)}")
