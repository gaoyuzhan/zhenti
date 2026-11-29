"""Find actual exam question starts and render the entire interval to the next start.

The old archive clips are hints, not reliable end boundaries. Do not use their
bottom edges: numeric strings in tables and multi-page questions can truncate them.
"""
from __future__ import annotations

import re
import unicodedata
from dataclasses import dataclass
from difflib import SequenceMatcher

import fitz
from PIL import Image, ImageChops, ImageOps

LABEL = re.compile(r"^\s*(\d{1,2})\s*[.、．]\s*(?!\d)(.*)$")
OPTION = re.compile(r"(?<![A-Za-z])([A-D])\s*[.、．:：)]")
SCORE_FLOOR = 1_000.0


def compact(value: str) -> str:
    return re.sub(r"\s+", "", unicodedata.normalize("NFKC", value))


@dataclass(frozen=True)
class Anchor:
    number: int
    page: int
    y: float
    x: float
    stem: str


def find_anchors(doc: fitz.Document, questions: list[dict]) -> dict[int, Anchor]:
    candidates: dict[int, list[Anchor]] = {i: [] for i in range(1, 48)}
    for page_no, page in enumerate(doc):
        data = page.get_text("dict", flags=fitz.TEXTFLAGS_DICT & ~fitz.TEXT_PRESERVE_IMAGES)
        for block in data["blocks"]:
            for line in block.get("lines", []):
                x0, y0, _, _ = line["bbox"]
                if x0 > min(90, page.rect.width * 0.16):
                    continue
                line_text = unicodedata.normalize("NFKC", "".join(span["text"] for span in line["spans"]))
                match = LABEL.match(line_text)
                if not match:
                    continue
                number = int(match.group(1))
                if number in candidates:
                    candidates[number].append(Anchor(number, page_no, y0, x0, match.group(2)))
    # PDF text may split the label from the question into independent spans.
    # Search the label itself only when no normal line candidate exists.
    for number, items in candidates.items():
        if items:
            continue
        for page_no, page in enumerate(doc):
            for label in (f"{number}.", f"{number}．", f"{number}、"):
                for rect in page.search_for(label):
                    if rect.x0 <= min(75, page.rect.width * 0.13):
                        items.append(Anchor(number, page_no, rect.y0, rect.x0, ""))
    expected = {int(q["number"]): q for q in questions}
    # Longest monotone question-number chain. Prefer the left-margin label and
    # a matching opening phrase over spurious numerals from tables/formulas.
    best: list[tuple[Anchor, float, list[Anchor]]] = []
    for number, items in candidates.items():
        q = expected.get(number, {})
        for candidate in items:
            hint = q.get("clip")
            page_error = abs(candidate.page + 1 - int(q.get("examPage", candidate.page + 1)))
            y_error = abs(candidate.y - (hint[1] + 4)) if hint and not page_error else 0
            stem = compact(candidate.stem)[:25]
            ref = compact(q.get("rawText", ""))[:25]
            similarity = SequenceMatcher(None, stem, ref[:len(stem)]).ratio() if stem and ref else 0
            score = SCORE_FLOOR + 20 * similarity - 12 * page_error - min(12, y_error / 20) - abs(candidate.x - 34) * .1
            choices = [(value, chain) for previous, value, chain in best
                       if previous.number < number and (previous.page, previous.y + 2) < (candidate.page, candidate.y)]
            previous_value, chain = max(choices, key=lambda x: x[0]) if choices else (0, [])
            best.append((candidate, previous_value + score, chain + [candidate]))
    if not best:
        return {}
    chain = max(best, key=lambda x: x[1])[2]
    return {anchor.number: anchor for anchor in chain}


def question_regions(doc: fitz.Document, number: int, anchors: dict[int, Anchor],
                     questions: dict[int, dict]) -> tuple[list[tuple[int, fitz.Rect]], bool]:
    start = anchors.get(number)
    successor = anchors.get(number + 1)
    exact = start is not None and (successor is not None or number == 47)
    # A missing label must never create a one-line "complete" image. Include
    # surrounding source pages until the next known anchor, plus a text fallback.
    if start is None:
        previous = next((anchors[n] for n in range(number - 1, 0, -1) if n in anchors), None)
        q = questions[number]
        first_page = previous.page if previous else max(0, min(len(doc) - 1, int(q.get("examPage", 1)) - 1))
        first_y = 20.0
    else:
        first_page, first_y = start.page, max(0.0, start.y - 4)
    if successor is None and number < 47:
        successor = next((anchors[n] for n in range(number + 2, 48) if n in anchors), None)
    last_page = successor.page if successor else len(doc) - 1
    last_y = max(0.0, successor.y - 1) if successor else None
    if last_page < first_page or (last_page == first_page and last_y is not None and last_y <= first_y):
        exact = False
        first_page = max(0, min(len(doc) - 1, int(questions[number].get("examPage", 1)) - 1))
        last_page = min(first_page + 1, len(doc) - 1)
        first_y, last_y = 0.0, None
    regions = []
    for page_no in range(first_page, last_page + 1):
        page = doc[page_no]
        bounds = page.rect
        # Wide crop retains all table columns and right-aligned answer options.
        # Keep page margins on cross-page intervals so continuation lines survive.
        y0 = first_y if page_no == first_page else 0.0
        y1 = last_y if page_no == last_page and last_y is not None else bounds.height
        if y1 - y0 >= 3:
            regions.append((page_no, fitz.Rect(10, y0, bounds.width - 10, y1) & bounds))
    return regions, exact


def render_regions(doc: fitz.Document, regions: list[tuple[int, fitz.Rect]], destination,
                   number: int, exact: bool) -> dict:
    if not regions:
        raise ValueError(f"No source regions for question {number}")
    texts, parts = [], []
    for page_no, rect in regions:
        page = doc[page_no]
        texts.append(page.get_text("text", clip=rect))
        pix = page.get_pixmap(matrix=fitz.Matrix(3, 3), clip=rect,
                              colorspace=fitz.csGRAY, alpha=False)
        img = Image.frombytes("L", (pix.width, pix.height), pix.samples)
        # Remove only genuinely blank vertical margins; never crop horizontally.
        mask = img.point(lambda p: 255 if p < 235 else 0)
        box = mask.getbbox()
        if box:
            img = img.crop((0, max(0, box[1] - 12), img.width, min(img.height, box[3] + 12)))
            parts.append(img)
    if not parts:
        raise ValueError(f"Empty source image for question {number}")
    width = max(img.width for img in parts)
    gap = 16
    output = Image.new("L", (width, sum(img.height for img in parts) + gap * (len(parts) - 1)), 255)
    y = 0
    for img in parts:
        output.paste(img, (0, y))
        y += img.height + gap
    destination.parent.mkdir(parents=True, exist_ok=True)
    ImageOps.autocontrast(output).save(destination, "WEBP", quality=92, method=4)
    text = unicodedata.normalize("NFKC", "\n".join(texts))
    # Never suppress the transcription if a choice image lacks an option.
    # Some genuine image-only options cannot be text-validated; those are safe
    # to display but are deliberately marked as needing the text fallback.
    labels = sorted(set(OPTION.findall(text)))
    label_ok = bool(re.search(r"(?m)^\s*" + str(number) + r"\s*[.、．]", text))
    complete = bool(exact and label_ok and (number > 40 or labels == list("ABCD")))
    return {"complete": complete, "pages": [p + 1 for p, _ in regions],
            "options": labels if number <= 40 else [], "questionLabel": label_ok,
            "boundsVerified": exact, "width": output.width, "height": output.height}


def self_test():
    doc = fitz.open()
    page = doc.new_page()
    page.insert_text((35, 80), "14. Previous question")
    page.insert_text((35, 100), "15. A long question starts")
    page.insert_text((50, 120), "Second line of question")
    page.insert_text((50, 140), "A. one  B. two  C. three  D. four")
    page.insert_text((35, 160), "16. Next question")
    qs = [{"number": n, "examPage": 1, "clip": [28, y, 559, y+10],
           "rawText": stem} for n, y, stem in [
               (14, 66, "Previous question"), (15, 86, "A long question starts"),
               (16, 146, "Next question")]]
    anchors = find_anchors(doc, qs)
    assert 15 in anchors and 16 in anchors
    regions, exact = question_regions(doc, 15, anchors, {q["number"]: q for q in qs})
    assert exact and "D. four" in doc[0].get_text("text", clip=regions[0][1])
    assert "Next question" not in doc[0].get_text("text", clip=regions[0][1])
    page.insert_text((35, 760), "17. Cross page")
    page2 = doc.new_page()
    page2.insert_text((50, 45), "A. one B. two C. three D. four")
    page2.insert_text((35, 70), "18. Next page question")
    qs += [{"number": 17, "examPage": 1, "rawText": "Cross page"},
           {"number": 18, "examPage": 2, "rawText": "Next page question"}]
    anchors = find_anchors(doc, qs)
    regions, exact = question_regions(doc, 17, anchors, {q["number"]: q for q in qs})
    assert exact and len(regions) == 2
    assert "D. four" in doc[1].get_text("text", clip=regions[1][1])
    doc.close()


if __name__ == "__main__":
    self_test()
    print("Same-page and cross-page boundary tests passed")
