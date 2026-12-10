import pymupdf
import os

os.makedirs('scratch/pdf_pages', exist_ok=True)
doc = pymupdf.open('assets/dimension pdf/catalogue.pdf')
print('Total pages:', len(doc))
for i in range(len(doc)):
    page = doc[i]
    txt = page.get_text().strip()
    print(f'Page {i+1}: {page.rect.width:.1f}x{page.rect.height:.1f}, text_len={len(txt)}')
    if 3 <= i <= 13:  # pages 4..14 (0-indexed 3..13)
        pix = page.get_pixmap(dpi=220)
        pix.save(f'scratch/pdf_pages/page_{i+1:02d}.png')
        print(f'  saved page_{i+1:02d}.png ({pix.width}x{pix.height})')
