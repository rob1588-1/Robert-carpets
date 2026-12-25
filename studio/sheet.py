# uso: python3 sheet.py salida.jpg t1 t2 ... (lee out/chk_t.jpg)
import sys
from PIL import Image
o,*ts=sys.argv[1:];cols=min(6,len(ts));rows=(len(ts)+cols-1)//cols
c=Image.new('RGB',(cols*360,rows*640))
for i,t in enumerate(ts):c.paste(Image.open(f'out/chk_{t}.jpg').resize((360,640)),((i%cols)*360,(i//cols)*640))
c.save(o,quality=85)
