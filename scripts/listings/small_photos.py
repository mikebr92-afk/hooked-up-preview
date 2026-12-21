"""Make the 800px version of every listing photo (NN.webp -> NN-800.webp) used by phones and gallery thumbnails.

Usage: python3 -I small_photos.py <repo>
Only rebuilds what is missing or older than its original. Removes versions whose original has gone.
Run it after any photo change; qa.mjs fails if one is missing.
"""
import glob
import os
import re
import sys

from PIL import Image

root = sys.argv[1]
made = removed = 0
for p in sorted(glob.glob(f'{root}/images/operators/*/[0-9][0-9].webp')):
    out = p[:-5] + '-800.webp'
    if os.path.exists(out) and os.path.getmtime(out) >= os.path.getmtime(p) and '--all' not in sys.argv:
        continue
    im = Image.open(p).convert('RGB')
    if im.width > 800:
        im = im.resize((800, round(im.height * 800 / im.width)), Image.LANCZOS)
    im.save(out, 'WEBP', quality=74, method=6)
    made += 1
for p in glob.glob(f'{root}/images/operators/*/*-800.webp'):
    if not os.path.exists(re.sub(r'-800\.webp$', '.webp', p)):
        os.remove(p)
        removed += 1
print(f'small photos: {made} made, {removed} removed')
