"""Regenerate the static results table after editing the official CSV."""
import csv
from html import escape
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CSV = ROOT / "Bristol-Backyard-Ultra-2026-Results.csv"
PAGE = ROOT / "results/bristol-backyard-ultra-2026/index.html"
START = "<!-- Official results: generated from CSV -->"
END = "<!-- End official results -->"


def render_table():
    with CSV.open(encoding="utf-8-sig", newline="") as source:
        header, *rows = csv.reader(source)
    if not rows or any(len(row) != len(header) for row in rows):
        raise ValueError("Check the official CSV header and result columns")
    headers = "".join(f'<th scope="col">{escape(value)}</th>' for value in header)
    lines = ['<table class="results-table" aria-label="Official Bristol Backyard Ultra 2026 results">',
             f"<thead><tr>{headers}</tr></thead>", "<tbody>"]
    for row in rows:
        cells = "".join(f"<td>{escape(value)}</td>" for value in row)
        lines.append(f"<tr>{cells}</tr>")
    return "\n".join([*lines, "</tbody></table>"])


if __name__ == "__main__":
    before, content = PAGE.read_text().split(START)
    _, after = content.split(END)
    PAGE.write_text(before + START + "\n" + render_table() + "\n" + END + after)
