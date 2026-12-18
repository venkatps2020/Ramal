"""Cell-accurate table reader for Ramal_Shastra_Notes_Final.docx.

Reads word/document.xml directly (no python-docx dependency) and returns every
table as a list of rows of cell strings, with empty cells preserved. Also
returns the body as a flat list of non-empty paragraphs (for headings/prose).
"""
import html
import os
import re
import zipfile

DEFAULT_DOCX = os.path.join(
    os.path.dirname(__file__), "..", "..", "Ramal_Shastra_Notes_Final.docx"
)


def _text(xml: str) -> str:
    return html.unescape("".join(re.findall(r"<w:t[^>]*>(.*?)</w:t>", xml, flags=re.S)))


def load(path: str = DEFAULT_DOCX):
    z = zipfile.ZipFile(path)
    x = z.read("word/document.xml").decode("utf8")
    tables = []
    for tbl in re.findall(r"<w:tbl>.*?</w:tbl>", x, flags=re.S):
        rows = []
        for tr in re.findall(r"<w:tr[ >].*?</w:tr>", tbl, flags=re.S):
            row = []
            for tc in re.findall(r"<w:tc>.*?</w:tc>", tr, flags=re.S):
                paras = [_text(p).strip() for p in re.findall(r"<w:p[ >].*?</w:p>", tc, flags=re.S)]
                row.append(" ".join(p for p in paras if p).strip())
            rows.append(row)
        tables.append(rows)
    # Flat paragraph list (tables included, empty paragraphs dropped).
    paras = [_text(p).strip() for p in re.findall(r"<w:p[ >].*?</w:p>", x, flags=re.S)]
    paras = [p for p in paras if p]
    return tables, paras


def find_table(tables, *header_prefix, min_rows=2):
    """First table whose first row starts with the given cell prefixes."""
    for t in tables:
        if len(t) >= min_rows and len(t[0]) >= len(header_prefix) and all(
            t[0][i].startswith(h) for i, h in enumerate(header_prefix)
        ):
            return t
    raise KeyError(header_prefix)


def find_tables(tables, *header_prefix, min_rows=2):
    out = []
    for t in tables:
        if len(t) >= min_rows and len(t[0]) >= len(header_prefix) and all(
            t[0][i].startswith(h) for i, h in enumerate(header_prefix)
        ):
            out.append(t)
    return out
