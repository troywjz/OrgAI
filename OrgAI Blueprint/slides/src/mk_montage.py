# -*- coding: utf-8 -*-
import os, sys, glob, math
from PIL import Image, ImageDraw

src, outdir = sys.argv[1], sys.argv[2]
n = int(sys.argv[3]) if len(sys.argv) > 3 else 4
files = sorted(glob.glob(os.path.join(src, '*.PNG')),
               key=lambda p: int(''.join(c for c in os.path.basename(p) if c.isdigit())))
os.makedirs(outdir, exist_ok=True)
cols = 2 if n == 4 else 3
rows = n // cols
CW, CH = 960, 540
for i in range(0, len(files), n):
    batch = files[i:i+n]
    sheet = Image.new('RGB', (CW*cols, CH*rows), (24,24,24))
    d = ImageDraw.Draw(sheet)
    for j, f in enumerate(batch):
        im = Image.open(f).convert('RGB').resize((CW-8, CH-8), Image.LANCZOS)
        x, y = (j % cols)*CW+4, (j//cols)*CH+4
        sheet.paste(im, (x, y))
        num = ''.join(c for c in os.path.basename(f) if c.isdigit())
        d.rectangle([x, y, x+52, y+30], fill=(0,0,0))
        d.text((x+10, y+8), 'p'+num, fill=(255,255,255))
    sheet.save(os.path.join(outdir, f'sheet{i//n+1:02d}.png'))
print('sheets', math.ceil(len(files)/n))
