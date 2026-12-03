# Contact sheet: one row per level, columns = themes, for a story id prefix.
import sys, glob, os
from PIL import Image, ImageDraw
d = 'tests/__screenshots__/local'
story = sys.argv[1]; out = sys.argv[2]
levels = ['off','block','dither','bitmap','bitmap-1bit']; themes = ['white','g100']
imgs = {(l,t): Image.open(f'{d}/{story}--{l}--{t}.png') for l in levels for t in themes if os.path.exists(f'{d}/{story}--{l}--{t}.png')}
w = max(i.width for i in imgs.values()); h = max(i.height for i in imgs.values())
sheet = Image.new('RGB', (w*len(themes)+10, (h+16)*len(levels)), 'white')
dr = ImageDraw.Draw(sheet)
for r,l in enumerate(levels):
    for c,t in enumerate(themes):
        if (l,t) in imgs: sheet.paste(imgs[(l,t)], (c*(w+10), r*(h+16)+16))
    dr.text((4, r*(h+16)+2), l, fill='red')
sheet.save(out)
