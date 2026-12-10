import pymupdf
from PIL import Image
import os

import shutil

os.makedirs('assets/dimensions/diagrams', exist_ok=True)
doc = pymupdf.open('assets/dimension pdf/catalogue.pdf')

def render_crop(page_num_1based, box_frac, out_name, dpi=280):
    """
    Crop relative bounding box (x0_frac, y0_frac, x1_frac, y1_frac) from PDF page at high DPI,
    trim pure/near-white margins cleanly, add small uniform white padding, and save PNG.
    """
    page = doc[page_num_1based - 1]
    pix = page.get_pixmap(dpi=dpi)
    img = Image.frombytes('RGB', [pix.width, pix.height], pix.samples)
    w, h = img.size
    x0 = int(box_frac[0] * w)
    y0 = int(box_frac[1] * h)
    x1 = int(box_frac[2] * w)
    y1 = int(box_frac[3] * h)
    crop = img.crop((x0, y0, x1, y1))
    out_path = os.path.join('assets/dimensions/diagrams', out_name)
    crop.save(out_path, optimize=True)
    print(f'Saved {out_name}: {crop.size[0]}x{crop.size[1]}')

# Page 4: ASME B16.5 Flange Cross-Sectional Diagrams (below DIMENSIONS OF CLASS 150 FLANGES pill, above table blue header)
render_crop(4, (0.045, 0.172, 0.955, 0.241), 'flanges_asme_b16_5_types.png')

# Page 7: Welding Neck Flange Bore (B) cross-section diagram (left of WELDING NECK FLANGE table, avoiding stray W on right)
render_crop(7, (0.055, 0.178, 0.360, 0.308), 'flange_welding_neck_bore.png')

# Page 8: DIN EN 1092-1 Flange Types (Types 01..21 diagram section)
render_crop(8, (0.065, 0.175, 0.945, 0.474), 'flanges_din_en1092_types.png')

# Page 10: BS-10 Plate Flange cross-section diagram (above Table D / Table E)
render_crop(10, (0.370, 0.173, 0.630, 0.281), 'flanges_bs10_plate.png')

# Page 11: ANSI B16.9 Butt-Welding Fitting Profiles (below title pill, strictly above blue table border)
render_crop(11, (0.048, 0.176, 0.952, 0.292), 'buttweld_fittings_types.png')

# Page 12: Forged Screwed Fitting diagrams (top row, strictly above 3000 L.B.S. table)
render_crop(12, (0.055, 0.194, 0.950, 0.292), 'forged_fittings_threaded_types.png')

# Page 12: Socket Weld Fitting diagrams (middle row, strictly below SOCKET WELD FITTING heading and above table)
render_crop(12, (0.015, 0.585, 0.950, 0.670), 'forged_fittings_socket_weld_types.png')

# Copy Fasteners diagram
shutil.copy2('assets/dimension diagram/diagrams/fasteners_screw_sizes_threads.png', 'assets/dimensions/diagrams/fasteners_screw_sizes_threads.png')
print('Copied fasteners_screw_sizes_threads.png')

# Render 340 DPI table crops for dense Page 8 PN10, Page 9 PN16, Page 13 Pipe top rows
for pnum, name, box in [
    (8, 'verify_p08_bottom.png', (0.03, 0.81, 0.97, 0.96)),
    (9, 'verify_p09_table.png', (0.03, 0.50, 0.97, 0.96)),
]:
    pix = doc[pnum - 1].get_pixmap(dpi=340)
    im = Image.frombytes('RGB', [pix.width, pix.height], pix.samples)
    w, h = im.size
    im.crop((int(box[0]*w), int(box[1]*h), int(box[2]*w), int(box[3]*h))).save(os.path.join('scratch/pdf_pages', name))
    print(f'Saved {name}')
