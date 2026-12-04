# Writes small copies of every flag to assets/flags-small (320px wide).
# Lists and grids show dozens of flags at once; decoding the 800px originals
# for each one is what ran phones out of memory on Browse.
# Run after adding or replacing a flag: python3 scripts/make-flag-thumbs.py
# then node scripts/generate-flag-assets.js
import os
from PIL import Image

ROOT = os.path.join(os.path.dirname(__file__), '..')
SRC = os.path.join(ROOT, 'assets', 'flags')
DST = os.path.join(ROOT, 'assets', 'flags-small')
WIDTH = 320

os.makedirs(DST, exist_ok=True)
count = 0
for name in sorted(os.listdir(SRC)):
    if not name.endswith('.png'):
        continue
    with Image.open(os.path.join(SRC, name)) as im:
        im = im.convert('RGBA')
        h = max(1, round(im.height * WIDTH / im.width))
        small = im.resize((WIDTH, h), Image.LANCZOS)
        # Opaque flags go to 256 colours (smaller than the originals); a flag
        # with see-through parts (Nepal) keeps full alpha
        if small.getextrema()[3][0] == 255:
            small = small.convert('RGB').quantize(256, method=Image.Quantize.MEDIANCUT)
        small.save(os.path.join(DST, name), optimize=True)
    count += 1
print(f'Wrote {count} thumbnails')
