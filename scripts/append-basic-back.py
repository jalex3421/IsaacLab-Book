"""Append the approved back cover to the PDF without changing its proportions."""
from pathlib import Path
import sys
import pymupdf

body, back, output = map(Path, sys.argv[1:])
with pymupdf.open(body) as pdf:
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
