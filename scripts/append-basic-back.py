"""Append the approved back cover to the PDF without changing its proportions."""
from pathlib import Path
import re
import sys
import pymupdf

def link_index(pdf):
    """Make each printed page number in the two-column index clickable."""
    for _, title, number in pdf.get_toc():
        if title != "索引":
            continue
        page = pdf[number - 1]
        # Only the index references are numeric words above the running footer.
        for x0, y0, x1, y1, word, *_ in page.get_text("words"):
            if y1 > page.rect.height - 35 or not re.fullmatch(r"\d+(?:、\d+)*", word):
                continue
            box = pymupdf.Rect(x0 - 1, y0 - 1, x1 + 1, y1 + 1)
            for ref in word.split("、"):
                if not 1 <= int(ref) < number:
                    raise ValueError(f"Invalid index reference: {ref}")
                for rect in page.search_for(ref, clip=box):
                    page.insert_link({"kind": pymupdf.LINK_GOTO, "from": rect,
                                      "page": int(ref) - 1, "to": pymupdf.Point(0, 0)})


body, back, output = map(Path, sys.argv[1:])
with pymupdf.open(body) as pdf:
    link_index(pdf)
    license_file = Path(__file__).resolve().parents[1] / "assets/chapter-01/IsaacLab-LICENSE.txt"
    pdf.embfile_add(license_file.name, license_file.read_bytes(), filename=license_file.name)
    size = pdf[0].rect
    page = pdf.new_page(width=size.width, height=size.height)
    page.insert_image(page.rect, filename=str(back), keep_proportion=True)
    toc = pdf.get_toc()
    pdf.set_toc(toc + [[1, "裏表紙", len(pdf)]])
    pdf.save(output, garbage=4, deflate=True)
with pymupdf.open(output) as result:
    assert len(result) >= 2
    assert not result.is_encrypted
    assert result[-1].get_images(), "missing back cover"
    print(f"{output}: {len(result)} pages")
