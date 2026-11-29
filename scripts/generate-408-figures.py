#!/usr/bin/env python3
"""Generate original-question crops for all indexed comprehensive questions and visual choices.

The crop metadata comes from WeatherCore/408's public exam archive index. The generated
assets are question-level source crops (not reconstructed diagrams), so the figure stays
faithful to the original paper and cannot be lost by OCR/text conversion.
"""

from __future__ import annotations

import json
import re
import urllib.request
from pathlib import Path

import fitz  # PyMuPDF
from PIL import Image, ImageOps
from exam_crop_boundaries import find_anchors, question_regions, render_regions, self_test

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "public" / "408-assets" / "figures"

BASE = "https://raw.githubusercontent.com/WeatherCore/408/main/408-mentor"
INDEX_URL = f"{BASE}/references/exam-archive/exam-index.json"

VISUAL_RE = re.compile(
    r"(如图|图中|下图|图所示|如下图|题\s*\d+[-a-zA-Z]*\s*图|"
    r"拓扑|结构图|示意图|波形|时序图|框图|树如|二叉树如|网络如)"
)

EVERFLOW_2026_BASE = (
    "https://raw.githubusercontent.com/EverflowCN/everflow-paper/main/"
    "site/data/zhenti/assets/2026"
)
EVERFLOW_2026 = {
    28: "q28-three-level-page-address.svg",
    36: "q36-vlan-switch.svg",
    37: "q37-route-topology.svg",
    43: "q43-instruction-formats.svg",
    44: "q44-datapath.svg",
    46: "q46-directory-inode.svg",
}

WRONG_BATCH_ID = "cs408-131-choice-review-20261111"
WRONG_BATCH_FILE = ROOT / "src" / "data" / "assistant-wrong-batches.ts"


def required_wrong_choice_ids() -> set[tuple[int, int]]:
    """Read the user's 131 wrong choices from the site source of truth."""
    source = WRONG_BATCH_FILE.read_text(encoding="utf-8")
    batch = re.search(
        rf"id:\s*'{re.escape(WRONG_BATCH_ID)}'.*?items:\s*\[(.*?)\]",
        source,
        re.DOTALL,
    )
    if batch is None:
        raise ValueError(f"missing 408 wrong-choice batch: {WRONG_BATCH_ID}")
    ids = {
        (int(year), int(number))
        for year, number in re.findall(
            r"\{\s*year:\s*(\d+)\s*,\s*question:\s*(\d+)\s*\}",
            batch.group(1),
        )
    }
    if len(ids) != 131:
        raise ValueError(f"expected 131 unique wrong choices, found {len(ids)}")
    return ids


Q26_SVG = """<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 210" role="img" aria-labelledby="t d">
<title id="t">2026 408 第26题资源访问操作</title>
<desc id="d">依次执行 wait(S)、访问资源、signal(S)。</desc>
<style>text{font-family:Arial,'Noto Sans SC',sans-serif;fill:#111}.box{fill:#fff;stroke:#111;stroke-width:2}.line{stroke:#111;stroke-width:2}</style>
<rect class="box" x="90" y="28" width="240" height="150"/>
<line class="line" x1="90" y1="78" x2="330" y2="78"/>
<line class="line" x1="90" y1="128" x2="330" y2="128"/>
<text x="210" y="62" text-anchor="middle" font-size="28">wait(S)</text>
<text x="210" y="112" text-anchor="middle" font-size="28">访问资源</text>
<text x="210" y="162" text-anchor="middle" font-size="28">signal(S)</text>
</svg>
"""


def download(url: str) -> bytes:
    request = urllib.request.Request(url, headers={"User-Agent": "zhenti-408-assets/1.0"})
    with urllib.request.urlopen(request, timeout=90) as response:
        return response.read()


def exam_url(year: int) -> str:
    folder = "2009-2019" if year <= 2019 else "2020-2025"
    return f"{BASE}/data/exams/{folder}/{year}.pdf"


def render_crop(doc: fitz.Document, page_number: int, clip: list[float], destination: Path) -> None:
    page = doc[page_number - 1]
    rect = fitz.Rect(*clip) & page.rect
    if rect.is_empty or rect.width < 5 or rect.height < 5:
        raise ValueError(f"invalid crop {clip} on page {page_number}")

    pix = page.get_pixmap(matrix=fitz.Matrix(3.0, 3.0), clip=rect, alpha=False, colorspace=fitz.csGRAY)
    image = Image.frombytes("L", (pix.width, pix.height), pix.samples)
    image = ImageOps.autocontrast(image)
    destination.parent.mkdir(parents=True, exist_ok=True)
    image.save(destination, "WEBP", quality=92, method=4)


def main() -> None:
    index = json.loads(download(INDEX_URL))
    self_test()
    required_ids = required_wrong_choice_ids()
    # Include every current review-plan choice, not just the original 131.
    review_source = (ROOT / 'src/data/408-review-plan.ts').read_text(encoding='utf-8')
    required_ids |= {(int(y), int(n)) for y, n in re.findall(r'"year"\s*:\s*(\d+)\s*,\s*"question"\s*:\s*(\d+)', review_source) if int(y) <= 2025 and int(n) <= 40}
    indexed_ids = {(int(q["year"]), int(q["number"])) for q in index["questions"]}
    comprehensive_ids = {(year, number) for year in range(2009, 2026) for number in range(41, 48)}
    missing_ids = (required_ids | comprehensive_ids) - indexed_ids
    if missing_ids:
        raise ValueError(f"required questions missing from source index: {sorted(missing_ids)}")

    # A matrix, resource-allocation table or code snippet can be essential even
    # when the source text does not contain words like "as shown in the figure".
    # Crop every recorded wrong choice so its complete original page excerpt is
    # always available beside the practice question.
    visual_questions = [
        q for q in index["questions"]
        if 2009 <= int(q["year"]) <= 2025
        and (
            (int(q["year"]), int(q["number"])) in comprehensive_ids
            or VISUAL_RE.search(q.get("rawText", ""))
            or (int(q["year"]), int(q["number"])) in required_ids
        )
    ]

    OUT.mkdir(parents=True, exist_ok=True)

    # Preserve existing source images and diagram fallbacks.
    manifest_path = OUT / "manifest.json"
    manifest: dict[str, str] = json.loads(manifest_path.read_text(encoding="utf-8")) if manifest_path.exists() else {}
    # Preserve and re-render all existing original screenshots, even if a prior
    # release selected them with different criteria.
    selected = {(int(q['year']), int(q['number'])) for q in visual_questions}
    selected |= {(int(k.split('-')[0]), int(k.split('-')[1])) for k, v in manifest.items() if v.endswith('.webp')}
    visual_questions = [q for q in index['questions'] if (int(q['year']), int(q['number'])) in selected]
    coverage = {}
    anchor_audit = {}
    by_year: dict[int, list[dict]] = {}
    for question in visual_questions:
        by_year.setdefault(int(question["year"]), []).append(question)

    for year in sorted(by_year):
        pdf_bytes = download(exam_url(year))
        doc = fitz.open(stream=pdf_bytes, filetype="pdf")
        try:
            all_questions = [q for q in index['questions'] if int(q['year']) == year]
            lookup = {int(q['number']): q for q in all_questions}
            anchors = find_anchors(doc, all_questions)
            anchor_audit[str(year)] = {'found': len(anchors), 'missing': sorted(set(range(1, 48)) - set(anchors))}
            for question in sorted(by_year[year], key=lambda q: int(q['number'])):
                number = int(question['number'])
                destination = OUT / str(year) / f'{number}.webp'
                regions, exact = question_regions(doc, number, anchors, lookup)
                key = f'{year}-{number}'
                coverage[key] = render_regions(doc, regions, destination, number, exact)
                manifest[key] = f'{year}/{number}.webp'
                if not coverage[key]['complete']:
                    print(f'NEEDS REVIEW {key}: {coverage[key]}')
            print(f'{year}: {len(anchors)}/47 question starts, {len(by_year[year])} images')
        finally:
            doc.close()

    # 2026 is not yet part of WeatherCore's crop index. Pull the verified
    # public vector redraws maintained by Everflow and add a faithful redraw for Q26.
    q26_path = OUT / "2026" / "26.svg"
    q26_path.parent.mkdir(parents=True, exist_ok=True)
    q26_path.write_text(Q26_SVG, encoding="utf-8")
    manifest["2026-26"] = "2026/26.svg"

    for number, filename in EVERFLOW_2026.items():
        destination = OUT / "2026" / f"{number}.svg"
        destination.parent.mkdir(parents=True, exist_ok=True)
        destination.write_bytes(download(f"{EVERFLOW_2026_BASE}/{filename}"))
        manifest[f"2026-{number}"] = f"2026/{number}.svg"

    missing_crops = [f"{year}-{number}" for year, number in sorted(comprehensive_ids)
                     if not manifest.get(f"{year}-{number}", "").endswith(".webp")
                     or not (OUT / manifest[f"{year}-{number}"]).is_file()]
    if missing_crops:
        raise ValueError(f"missing comprehensive source crops: {missing_crops}")

    # The UI hides text only after a new crop passes the conservative checks.
    (OUT / 'coverage.json').write_text(json.dumps({'version': 2, 'anchors': anchor_audit, 'items': coverage}, ensure_ascii=False, indent=2) + '\n', encoding='utf-8')
    print(f"Crop audit: {sum(item['complete'] for item in coverage.values())}/{len(coverage)} complete; {sum(not item['complete'] for item in coverage.values())} retain text fallback")
    (OUT / "manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2) + "\n",
        encoding="utf-8",
    )
    (OUT / "README.txt").write_text(
        "Generated from original 408 exam PDFs using WeatherCore/408 crop metadata.\n"
        "These files are source-question crops for study/reference; do not treat OCR text as authoritative.\n",
        encoding="utf-8",
    )
    print(f"verified {len(comprehensive_ids)} comprehensive source crops (2009–2025); {len(manifest)} total figure entries")


if __name__ == "__main__":
    main()
