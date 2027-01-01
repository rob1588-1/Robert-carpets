# enseña una franja de YouTube como se ve en televisor, computadora y teléfono: python3 scenes3d/banner_recortes.py franja.jpg salida.jpg
import sys
from PIL import Image
a=Image.open(sys.argv[1]);P=[a.resize((1280,720)),a.crop((0,508,2560,931)).resize((1280,212)),a.crop((663,551,1898,889)).resize((1280,350))]
M=Image.new('RGB',(1280,1322),'#fff');y=0
for p in P:M.paste(p,(0,y));y+=p.size[1]+20
M.save(sys.argv[2])
