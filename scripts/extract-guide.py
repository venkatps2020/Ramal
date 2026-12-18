#!/usr/bin/env python3
"""Extract the practitioner guide (notes chapter 1) and the remedies (notes chapter 4) into
src/lib/data/practitioner-guide.ts (Phase 6).

  GUIDE_SECTIONS   -- 1.1 to 1.5, each as page blocks (paragraphs, callout boxes, tables).
  REMEDY_INTRO     -- 4.0 text and the four golden principles.
  PLANET_REMEDIES  -- 4.1, one entry per planet: significations, "how this planet helps", remedies by category.
  RITUALS          -- 4.2.1 to 4.2.7 as page blocks.
  BEFORE_CASTING   -- the golden casting rule and the 3-6-9 invocation (notes 2.3) and the six ethical boundaries (1.1.2).
The notes give every mantra in Roman transliteration; the script fails if any Devanagari is found.
"""
import json
import os
import re
import sys

HERE = os.path.dirname(os.path.abspath(__file__))
OUT = os.path.join(HERE, "..", "src", "lib", "data", "practitioner-guide.ts")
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


def clean(blocks):
    out = []
    for b in blocks:
        if b["kind"] == "p":
            if re.match(r"^Figure \d+\.\d+:", b["text"]):
                continue
            out.append(b)
        elif b["kind"] == "box":
            paras = [p for p in b["paras"] if not re.match(r"^Figure \d+\.\d+:", p)]
            if paras and not re.match(r"^(RAMAL SHASTRA — ILLUSTRATED|CHAPTER \d)", paras[0]):
                out.append({"kind": "box", "paras": paras})
        else:
            rows = b["rows"]
            if rows and re.match(r"^(CHAPTER \d|RAMAL SHASTRA)", rows[0][0]):
                continue
            if all(len(r) == 1 for r in rows):
                # One-column table: a captioned box. Drop the "Figure N.N" caption row.
                paras = [line for r in rows for line in r[0].split("\n") if line and not re.match(r"^Figure \d+\.\d+", line)]
                if paras:
                    out.append({"kind": "box", "paras": paras})
                continue
            out.append(b)
    return out


# ---------------------------------------------------------------- chapter 1
starts = [idx(f"1.{n} ") for n in range(1, 6)]
end1 = idx("2.1 ")
guide = []
for i, s in enumerate(starts):
    e = starts[i + 1] if i + 1 < len(starts) else end1
    guide.append({"title": T[s], "blocks": clean(B[s + 1 : e])})

# ---------------------------------------------------------------- chapter 4
s40 = idx("4.0 How Planets")
s41 = idx("4.1 Unified Master Planetary")
s42 = idx("4.2 Specialized Rituals")
s50 = idx("5.0 The Dharma")
intro = clean(B[s40 + 1 : s41])
table = next(B[k] for k in range(s41, s42) if B[k]["kind"] == "table")
planets = []
for row in table["rows"][1:]:
    name = row[0].strip()
    sig = [l for l in row[1].split("\n") if l.strip()]
    lines = [l.strip() for l in row[2].split("\n") if l.strip()]
    helps = ""
    cats = []
    for l in lines:
        if l.startswith("How This Planet Helps:"):
            helps = l.replace("How This Planet Helps:", "").strip()
        elif l.startswith("•"):
            head, _, rest = l.lstrip("• ").partition(":")
            cats.append({"title": head.strip(), "items": [rest.strip()] if rest.strip() else []})
        elif cats:
            cats[-1]["items"].append(l)
        else:
            helps = (helps + " " + l).strip()
    planets.append({"planet": name.split(" (")[0], "name": name, "significations": sig, "helps": helps, "categories": cats})
assert [p["planet"] for p in planets] == ["Sun", "Moon", "Mars", "Jupiter", "Mercury", "Venus", "Saturn", "Rahu", "Ketu"], [p["planet"] for p in planets]
for p in planets:
    assert p["helps"] and p["categories"] and all(c["items"] for c in p["categories"]), p["planet"]
rituals = clean(B[s42 + 1 : s50])

# ---------------------------------------------------------------- before casting
golden = next(T[k] for k in range(len(T)) if T[k].startswith("Golden Casting Rule:"))
invocation_src = next(T[k] for k in range(len(T)) if "Perform the 3-6-9 Pre-Casting Invocation silently" in T[k])
invocation = re.search(r"Perform the 3-6-9 Pre-Casting Invocation silently: ([^.]+\.)", invocation_src).group(1)
b112 = idx("1.1.2 ")
bound_tbl = next(B[k] for k in range(b112, starts[1]) if B[k]["kind"] == "table")
boundaries = [{"rule": r[0], "detail": r[1], "why": r[2]} for r in bound_tbl["rows"][1:]]
assert len(boundaries) == 6, len(boundaries)

data = {
    "guide": guide,
    "remedyIntro": intro,
    "planets": planets,
    "rituals": rituals,
    "beforeCasting": {"golden": golden, "invocation": invocation, "boundaries": boundaries},
}
blob = json.dumps(data, ensure_ascii=False, indent=1)
m = DEV.search(blob)
if m:
    print("ERROR: Devanagari in output:", blob[max(0, m.start() - 60) : m.start() + 20], file=sys.stderr)
    sys.exit(1)
with open(OUT, "w") as f:
    f.write("// Practitioner guide (notes chapter 1) and remedies (notes chapter 4), Phase 6.\n")
    f.write("// Generated by scripts/extract-guide.py from Ramal_Shastra_Notes_Final.docx. Do not hand-edit.\n")
    f.write('import type { GuideData } from "@/lib/types/guide";\n')
    f.write("export const GUIDE: GuideData = " + blob + ";\n")
print(f"guide {len(guide)} sections, {len(planets)} planets, rituals {len(rituals)} blocks, {len(boundaries)} boundaries -> {os.path.relpath(OUT)}")
