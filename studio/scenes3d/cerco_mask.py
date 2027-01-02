# Mascara de paises del mapa ancho: R=China, G=lado de EE. UU. (Japon, Corea del Sur, Taiwan, Filipinas), B=bordes; + estrellas de la bandera
import json,math,sys
import numpy as np
from PIL import Image,ImageDraw
n_=sys.argv[1] if len(sys.argv)>1 else 'ancho'
L0,L1,A0,A1,W,H=(96,156,50,-3,6000,6091) if n_=='ancho' else (18,80,56,-5,7600,0) if n_=='golfo' else (18,180,74,4,8192,0) if n_=='rus' else (115,137,46.5,32,5000,0) if n_=='corea' else (104,262,60,-6,6400,0) if n_=='pacam' else (34,142,46,-12,6400,0) if n_=='petro' else (70,300,72,-40,8192,0) if n_=='pacg' else (10,165,62,-32,8192,0) if n_=='petg' else (104,246,60,-6,6000,0)
my=lambda a:math.degrees(math.log(math.tan(math.pi/4+math.radians(max(-85,min(85,a)))/2)))
m0,m1=my(A0),my(A1);H=H or round(W*(m0-m1)/(L1-L0));px=lambda q:((q[0]-L0)/(L1-L0)*W,(m0-my(q[1]))/(m0-m1)*H)
T=json.load(open('node_modules/world-atlas/countries-10m.json'));s,t=T['transform']['scale'],T['transform']['translate'];A=[]
for a in T['arcs']:
    x=y=0;o=[]
    for d in a:x+=d[0];y+=d[1];o.append((x*s[0]+t[0],y*s[1]+t[1]))
    A.append(o)
def ring(r):
    o=[]
    for i in r:
        a=A[i] if i>=0 else A[~i][::-1];o+=a if not o else a[1:]
    return o
IM=[Image.new('L',(W,H)) for _ in range(3)];D=[ImageDraw.Draw(i) for i in IM]
AL={'Japan','South Korea','Taiwan','Philippines'} if n_=='ancho' else {'United States of America','Taiwan'} if n_ in('pacam','pacg') else {'United States of America'}
for g in T['objects']['countries']['geometries']:
    if g['type'] is None or 'arcs' not in g:continue
    P=[g['arcs']] if g['type']=='Polygon' else g['arcs'];n=g['properties']['name'];k=0 if n in('China','Hong Kong','Macao') else 1 if n in AL else None
    for p in P:
        for j,r in enumerate(p):
            c=ring(r)
            if (L1>180 or n_=='rus') and max(q[0] for q in c)-min(q[0] for q in c)>300:c=[(q[0]+360 if q[0]<0 else q[0],q[1]) for q in c]
            elif L1>180 and sum(q[0] for q in c)/len(c)<L0-20:c=[(q[0]+360,q[1]) for q in c]
            xs=[q[0] for q in c];ys=[q[1] for q in c]
            if max(xs)<L0-1 or min(xs)>L1+1 or max(ys)<A1-1 or min(ys)>A0+1:continue
            c=[px(q) for q in c]
            if k is not None:D[k].polygon(c,fill=255 if j==0 else 0)
            D[2].line(c+[c[0]],fill=255,width=5 if k is not None else 3,joint='curve')
Image.merge('RGB',IM).resize((W//2,H//2),Image.LANCZOS).save(f'assets/crc_{n_}_mask.png')
if n_!='ancho':sys.exit()
S=Image.new('L',(W//4,H//4));d=ImageDraw.Draw(S)
def star(lo,la,r,rot=0):
    x,y=[v/4 for v in px((lo,la))];d.polygon([(x+math.cos(-math.pi/2+rot+i*math.pi/5)*(r if i%2==0 else r*.382),y+math.sin(-math.pi/2+rot+i*math.pi/5)*(r if i%2==0 else r*.382)) for i in range(10)],fill=255)
star(103.5,36,95);[star(a,b,32,c) for a,b,c in((109.8,40.6,.4),(112.6,37.8,.1),(112.6,34.2,-.1),(109.8,31.4,-.4))]
S.save('assets/crc_ancho_stars.png');print('ok')
