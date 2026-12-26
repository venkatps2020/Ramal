#!/usr/bin/env python3
"""Extract the house-page content from Ramal_Shastra_Notes_Final.docx (Phase 3).

Writes src/lib/data/house-pages.ts:
  HOUSE_PAGES[1..16]   -- for houses 1-12 the notes' house section split into its sub-sections (x.y.1 metadata,
                          x.y.2 significations, x.y.3 interpretation rules, x.y.4 character profile, the classical
                          rules intro + worked example); for houses 13-16 the section 9.1 breakdown and the 9.3 profile.
                          The 50-question bank (x.y.5) is not copied: it is already in notes-questions.ts.
  CLASSICAL_RULE_TEXT  -- the classical Prashna Samooh Q&A rules, verbatim (key "house.Q"), used by
                          house-rules.ts and its test.
  CHEAT_SHEET          -- section 3.5, the one-page quick scan of all 16 houses.
Blocks are {kind: "h"|"p"|"table", ...}. Text is English (the notes are written in English with Roman
transliteration); any Devanagari is dropped and counted, and the script fails if any is found.
"""
import html
import json
import os
import re
import sys
import zipfile

HERE = os.path.dirname(os.path.abspath(__file__))
DOCX = os.path.join(HERE, "..", "..", "Ramal_Shastra_Notes_Final.docx")
OUT = os.path.join(HERE, "..", "src", "lib", "data", "house-pages.ts")
DEVANAGARI = re.compile(r"[\u0900-\u097F]")


def text_of(xml):
    t = html.unescape("".join(re.findall(r"<w:t(?: [^>]*)?>(.*?)</w:t>", xml, flags=re.S)))
    return re.sub(r"\s+", " ", t).strip()


def body_blocks():
    x = zipfile.ZipFile(DOCX).read("word/document.xml").decode("utf8")
    body = x[x.index("<w:body>") + 8 : x.rindex("</w:body>")]
    out = []
    pos = 0
    for m in re.finditer(r"<w:tbl>.*?</w:tbl>|<w:p[ >].*?</w:p>", body, flags=re.S):
        chunk = m.group(0)
        if chunk.startswith("<w:tbl>"):
            rows = []
            for tr in re.findall(r"<w:tr[ >].*?</w:tr>", chunk, flags=re.S):
                cells = ["\n".join(t for t in (text_of(p) for p in re.findall(r"<w:p[ >].*?</w:p>", tc, flags=re.S)) if t) for tc in re.findall(r"<w:tc>.*?</w:tc>", tr, flags=re.S)]
                if any(cells):
                    rows.append(cells)
            if not rows:
                continue
            if len(rows) == 1 and len(rows[0]) == 1:
                # A one-cell table is a callout box (banners, rule boxes, figure captions).
                out.append({"kind": "box", "paras": rows[0][0].split("\n")})
            else:
                out.append({"kind": "table", "rows": rows})
        else:
            t = text_of(chunk)
            if t:
                out.append({"kind": "p", "text": t})
    return out


BLOCKS = body_blocks()
def flat(b):
    if b["kind"] == "p":
        return b["text"]
    if b["kind"] == "box":
        return " ".join(b["paras"])
    return " ".join(" ".join(r) for r in b["rows"])


TEXTS = [flat(b) for b in BLOCKS]


def index_of(pred, start=0, any_kind=False):
    for i in range(start, len(BLOCKS)):
        if (any_kind or BLOCKS[i]["kind"] == "p") and pred(TEXTS[i]):
            return i
    raise KeyError(pred)


def until(start, pred):
    """Blocks from start (exclusive) up to the first paragraph matching pred."""
    for i in range(start + 1, len(BLOCKS)):
        if BLOCKS[i]["kind"] != "table" and pred(TEXTS[i]):
            return BLOCKS[start + 1 : i], i
    return BLOCKS[start + 1 :], len(BLOCKS)


HOUSE_SECTION = {1: "5.1", 5: "5.2", 9: "5.3", 2: "6.1", 6: "6.2", 10: "6.3", 3: "7.1", 7: "7.2", 11: "7.3", 4: "8.1", 8: "8.2", 12: "8.3"}
BANNER = re.compile(r"^RAMAL SHASTRA — ILLUSTRATED|^Figure \d+\.\d+:")
dropped = 0


# Owner rulings that reword a notes line (the Final book wins): notes wording -> app wording.
REWORDED = {
    "early school education (Grades 1\u20137); student behavior/streams (Grades 8\u201312 & college) & exam performance.":
        "early education and schooling; student effort, attendance and conduct. Stream choice and exam results are read in House 5.",
}
reworded = set()


def reword(b):
    if b["kind"] == "p":
        for old, new in REWORDED.items():
            if old in b["text"]:
                reworded.add(old)
                b = {**b, "text": b["text"].replace(old, new)}
    return b


def clean(blocks):
    global dropped
    out = []
    for b in map(reword, blocks):
        if b["kind"] in ("p", "box"):
            t = flat(b)
            if BANNER.search(t) or re.match(r"^SECTION \d", t):
                continue
            if DEVANAGARI.search(t):
                dropped += 1
                continue
            out.append(b)
        else:
            rows = [[c for c in r] for r in b["rows"]]
            if any(DEVANAGARI.search(c) for r in rows for c in r):
                dropped += 1
                continue
            out.append(b)
    return out


def sub_title(t):
    return re.sub(r"^\d+\.\d+\.\d+\s+", "", t).strip()


pages = {}
rule_text = {}
for house, sec in HOUSE_SECTION.items():
    start = index_of(lambda t, s=sec: t.startswith(f"SECTION {s} "), any_kind=True)
    section_title = BLOCKS[start]["paras"][0] if BLOCKS[start]["kind"] == "box" else TEXTS[start]
    # Sub-sections x.y.N in order.
    heads = []
    i = start
    while True:
        try:
            j = index_of(lambda t, s=sec: re.match(rf"^{re.escape(s)}\.\d+ ", t) is not None, i + 1)
        except KeyError:
            break
        if j > start + 3000:
            break
        heads.append(j)
        i = j
        if re.search(r"Classical Prashna Samooh", TEXTS[j]):
            break
    end_pred = lambda t: re.match(r"^(SECTION \d|Chapter \d+:|RAMAL SHASTRA — ILLUSTRATED|Classical Practitioner|\d\.0 )", t) is not None
    subsections = []
    for k, h in enumerate(heads):
        title = sub_title(TEXTS[h])
        if k + 1 < len(heads):
            blocks = BLOCKS[h + 1 : heads[k + 1]]
        else:
            blocks, _ = until(h, end_pred)
        if "Question Bank" in title:
            continue  # already in notes-questions.ts
        if "Classical Prashna Samooh" in title:
            # Keep the intro and worked example; the Q&A rules go to CLASSICAL_RULE_TEXT.
            intro = []
            q = None
            for b in blocks:
                if b["kind"] == "p":
                    m = re.match(r"^Q(\d+)\.\s*(.*)$", b["text"])
                    if m:
                        q = f"{house}.{int(m.group(1))}"
                        rule_text[q] = [b["text"]]
                        continue
                    if q:
                        rule_text[q].append(b["text"])
                        continue
                intro.append(b)
            blocks = intro
        subsections.append({"title": title, "blocks": clean(blocks)})
    pages[house] = {"house": house, "section": sec, "title": section_title, "subsections": subsections}

# Witness houses 13-16: section 9.1 (breakdown, shared) and 9.3 profiles (one per figure).
s91 = index_of(lambda t: t.startswith("9.1 Detailed Breakdown"), any_kind=True)
s92 = index_of(lambda t: t.startswith("9.2 Multi-House Relationship Chaining"), any_kind=True)
s93 = index_of(lambda t: t.startswith("9.3 Character Profiles"), any_kind=True)
s94 = index_of(lambda t: t.startswith("9.4 Sakshi"), any_kind=True)
breakdown = clean(BLOCKS[s91 + 1 : s92])
profiles = BLOCKS[s93 + 1 : s94]
# 9.3 is one table, one row per witness figure (#13-#16) under a header row.
per = {}
for blk in profiles:
    if blk["kind"] != "table":
        continue
    head = blk["rows"][0]
    for row in blk["rows"][1:]:
        m = re.search(r"#(1[3-6])", row[0])
        if m:
            per[int(m.group(1))] = [{"kind": "table", "rows": [head, row]}]
for house in (13, 14, 15, 16):
    pages[house] = {
        "house": house,
        "section": "9.1",
        "title": f"Witness House {house}",
        "subsections": [
            {"title": f"Character profile of Shakal #{house} (section 9.3)", "blocks": clean(per.get(house, []))},
            {"title": "The four witness houses (section 9.1)", "blocks": breakdown},
        ],
    }

s35 = index_of(lambda t: t.startswith("3.5 One-Page Quick-Scan"), any_kind=True)
s4 = index_of(lambda t: t.startswith("4.0 How Planets"), any_kind=True)
cheat = clean(BLOCKS[s35 + 1 : s4])

if dropped:
    print(f"ERROR: {dropped} blocks contained Devanagari", file=sys.stderr)
    sys.exit(1)
assert reworded == set(REWORDED), "a reworded notes line was not found"
assert len(rule_text) == 101, len(rule_text)
for h in range(13, 17):
    assert pages[h]["subsections"][0]["blocks"], f"no 9.3 profile for {h}"

# Final book p. 314 (owner, 2026-12-26): wording of the House 13 and 15 witness descriptions.
BOOK_WITNESS_WORDING = [
    ("wealth of speech", "conversation, an enemy's wealth"),
    ("represents arbitrator/broker/person in a deal", "represents the person asking and the mediator (arbitrator, broker or person in a deal)"),
]


def book_wording(text):
    for old, new in BOOK_WITNESS_WORDING:
        text = text.replace(old, new)
    return text


with open(OUT, "w") as f:
    f.write("// House pages (Phase 3): notes house sections, witness breakdown and profiles, classical rules, cheat sheet.\n")
    f.write("// Generated by scripts/extract-house-pages.py from Ramal_Shastra_Notes_Final.docx. Do not hand-edit.\n")
    f.write('import type { HousePage, PageBlock } from "@/lib/types/house-pages";\n')
    f.write("export const HOUSE_PAGES: Record<number, HousePage> = " + book_wording(json.dumps(pages, ensure_ascii=False, indent=1)) + ";\n")
    f.write("/** Classical Prashna Samooh rules, verbatim: key \"house.Q\", paragraphs in order. */\n")
    f.write("export const CLASSICAL_RULE_TEXT: Record<string, string[]> = " + json.dumps(rule_text, ensure_ascii=False, indent=1) + ";\n")
    f.write("export const CHEAT_SHEET: PageBlock[] = " + json.dumps(cheat, ensure_ascii=False, indent=1) + ";\n")
print(f"{len(pages)} house pages, {len(rule_text)} classical rules, cheat sheet {len(cheat)} blocks -> {os.path.relpath(OUT)}")
for h in sorted(pages):
    print(h, [ (s["title"][:40], len(s["blocks"])) for s in pages[h]["subsections"]])
