from PIL import Image

img = Image.open('logo/apollo-forge-and-fittings-logo.jpg').convert('RGB')
# Verify pure white background at corners
print('Top-left pixel:', img.getpixel((0, 0)), 'Bottom-right pixel:', img.getpixel((1023, 341)))

# Band 1: y=219..282 (safe padding within pure white gaps y=216..222 and y=278..286)
# Crop "APOLLO FORGE AND FITTING" excluding trailing "S" (which starts at x=978)
y0, y1 = 219, 282
text_crop = img.crop((10, y0, 975, y1))  # width = 965px (x=10..974, G ends at 972)

# Clear the entire Band 1 strip with pure white
out = img.copy()
white_strip = Image.new('RGB', (1024, y1 - y0), (255, 255, 255))
out.paste(white_strip, (0, y0))

# Center "APOLLO FORGE AND FITTING" across the 1024px canvas (matching center ~512)
paste_x = (1024 - text_crop.width) // 2
out.paste(text_crop, (paste_x, y0))
print(f'Pasted "APOLLO FORGE AND FITTING" ({text_crop.width}px) at x={paste_x} (right edge={paste_x + text_crop.width})')

out_path = 'logo/apollo-forge-and-fitting-logo.jpg'
out.save(out_path, format='JPEG', quality=98, subsampling=0)
print('Saved:', out_path)
