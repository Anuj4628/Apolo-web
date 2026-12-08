from PIL import Image
import numpy as np

img = Image.open('logo/apollo-forge-and-fittings-logo.jpg').convert('RGB')
arr = np.array(img)
h, w, _ = arr.shape
print('Image shape:', w, h)

# Find rows where orange text appears (R > 180 and G < 150 and B < 80)
orange_mask = (arr[:, :, 0] > 180) & (arr[:, :, 1] < 150) & (arr[:, :, 2] < 80)
nonwhite_mask = (arr[:, :, 0] < 240) | (arr[:, :, 1] < 240) | (arr[:, :, 2] < 240)

row_counts = nonwhite_mask.sum(axis=1)
for y in range(h):
    if row_counts[y] > 0:
        pass

# Group contiguous non-white vertical bands
in_band = False
bands = []
for y in range(h):
    if row_counts[y] > 5 and not in_band:
        start = y
        in_band = True
    elif row_counts[y] <= 5 and in_band:
        bands.append((start, y - 1))
        in_band = False
if in_band:
    bands.append((start, h - 1))

print('Vertical bands:', bands)

# Inspect columns in the APOLLO FORGE AND FITTINGS band (likely band around y=215-285)
for b_idx, (y0, y1) in enumerate(bands):
    col_mask = nonwhite_mask[y0:y1+1, :].any(axis=0)
    xs = np.where(col_mask)[0]
    if len(xs):
        print(f'Band {b_idx}: y={y0}..{y1}, x={xs[0]}..{xs[-1]}')

# Inspect character x-segments in the second-to-last band (main orange text)
y0, y1 = bands[-2]
col_sum = nonwhite_mask[y0:y1+1, :].sum(axis=0)
in_c = False
chars = []
for x in range(w):
    if col_sum[x] > 0 and not in_c:
        cx0 = x
        in_c = True
    elif col_sum[x] == 0 and in_c:
        chars.append((cx0, x - 1))
        in_c = False
if in_c:
    chars.append((cx0, w - 1))

print('Letters in main orange text band:', len(chars), 'last 5:', chars[-5:])
