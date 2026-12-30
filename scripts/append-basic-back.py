"""Extend the front cover band and append the back cover."""
from pathlib import Path
import sys
import pymupdf

body, back, output = map(Path, sys.argv[1:])
with pymupdf.open(body) as pdf:
    size = pdf[0].rect
    # The mint band starts at row 1259 of the 1586 px tall basic-front.jpg.
    band_top = size.height * 1259 / 1586
    mint = (199 / 255, 252 / 255, 232 / 255)
    band = pymupdf.Rect(0, band_top, size.width, size.height)
    pdf[0].draw_rect(band, color=None, fill=mint, overlay=False)
    # Cover the JPEG's soft transition with one straight edge across the page.
    edge = pymupdf.Rect(0, band_top - 1, size.width, band_top + 2)
    pdf[0].draw_rect(edge, color=None, fill=mint)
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
