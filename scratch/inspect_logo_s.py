from PIL import Image
import numpy as np

img = Image.open('logo/apollo-forge-and-fittings-logo.jpg').convert('RGB')
arr = np.array(img)
y0, y1 = 223, 277
# Detect actual orange ink pixels
orange = (arr[y0:y1+1, :, 0] > 200) & (arr[y0:y1+1, :, 1] < 165) & (arr[y0:y1+1, :, 2] < 90)
col_counts = orange.sum(axis=0)

# Print column occupancy from x=850..1023
in_c = False
segs = []
for x in range(len(col_counts)):
    if col_counts[x] > 2 and not in_c:
        cx0 = x
        in_c = True
    elif col_counts[x] <= 2 and in_c:
        segs.append((cx0, x - 1))
        in_c = False
if in_c:
    segs.append((cx0, len(col_counts) - 1))

print('Segments (all):', segs)
print('Last 5 segments:', segs[-5:])
# Print detailed counts around the last 2 letters
for x in range(920, 1024):
    if col_counts[x] > 0:
        print(f'x={x}: {col_counts[x]}', end='  ')
print()
