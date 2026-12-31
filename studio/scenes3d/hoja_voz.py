# hoja de cuadros con las palabras de la voz debajo: python3 scenes3d/hoja_voz.py plan carpeta voces salida.jpg desde hasta [paso]
import json,sys,os
from PIL import Image,ImageDraw,ImageFont
PL,FR,D,O,a,b=sys.argv[1:7];st=float(sys.argv[7]) if len(sys.argv)>7 else 1;J=json.load(open(PL));W=[]
for k,t in J['partes'].items():W+=[(t+x,t+y,w) for w,x,y in json.load(open(f'{D}/t{k}.json'))]
T=[];t=float(a)
while t<float(b):T.append(t);t+=st
c=6;w,h=320,180;im=Image.new('RGB',(c*w,(len(T)+c-1)//c*(h+34)),'#111');d=ImageDraw.Draw(im);f=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',12)
for i,t in enumerate(T):
    x,y=i%c*w,i//c*(h+34);p=f'{FR}/{round(t*30):05d}.jpg'
    if os.path.exists(p):im.paste(Image.open(p).resize((w,h)),(x,y))
    s=' '.join(q[2] for q in W if t-.5*st<=q[0]<t+.5*st);d.text((x+3,y+h+1),f'{t:.1f}',fill='#fc0',font=f);d.text((x+3,y+h+15),s[:48],fill='white',font=f)
im.save(O,quality=85)
