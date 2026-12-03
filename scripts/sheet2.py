# Compact sheet: several stories side by side, rows = levels (white theme) + 1bit g100.
import sys, os
from PIL import Image, ImageDraw
d='tests/__screenshots__/local'; out=sys.argv[1]; stories=sys.argv[2:]
rows=[('block','white'),('dither','white'),('bitmap','white'),('bitmap-1bit','white'),('bitmap-1bit','g100')]
cols=[]
for s in stories:
    ims=[Image.open(f'{d}/{s}--{l}--{t}.png') for l,t in rows]
    w=max(i.width for i in ims); cols.append((w,ims))
H=[max(c[1][r].height for c in cols) for r in range(len(rows))]
sheet=Image.new('RGB',(sum(w+8 for w,_ in cols), sum(h+12 for h in H)),'#ccc')
x=0
for w,ims in cols:
    y=0
    for r,i in enumerate(ims):
        sheet.paste(i,(x,y+12)); y+=H[r]+12
    x+=w+8
dr=ImageDraw.Draw(sheet); y=0
for r,(l,t) in enumerate(rows): dr.text((2,y),f'{l} {t}',fill='red'); y+=H[r]+12
sheet.thumbnail((1800,4000)); sheet.save(out)
