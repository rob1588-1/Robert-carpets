# Capa de países para los mapas del cerco: protagonistas con SU BANDERA, vecinos con color suave y bordes.  uso: python3 scenes3d/cerco_paises.py ancho|pacam  -> assets/crc_<n>_pais.png (RGBA)
import json,math,sys
import numpy as np
from PIL import Image,ImageDraw
n_=sys.argv[1];A41=len(sys.argv)>2 and sys.argv[2]=='1941' # 1941: Corea y Taiwán eran territorio de Japón
L0,L1,A0,A1,W={'golfo':(18,80,56,-5,7600),'rus':(18,180,74,4,8192),'corea':(115,137,46.5,32,5000),'ancho':(96,156,50,-3,6000),'pacam':(104,262,60,-6,6400),'petro':(34,142,46,-12,6400),'pacg':(70,300,72,-40,8192),'petg':(10,165,62,-32,8192)}[n_];NK=n_ in('rus','corea') # mapas del video de Corea del Norte: China y Rusia con su bandera en la misma capa
my=lambda a:math.degrees(math.log(math.tan(math.pi/4+math.radians(max(-85,min(85,a)))/2)));m0,m1=my(A0),my(A1);H=round(W*(m0-m1)/(L1-L0));px=lambda q:((q[0]-L0)/(L1-L0)*W,(m0-my(q[1]))/(m0-m1)*H)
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
def star(d,x,y,r,f,n=5,k=.382,rot=0):d.polygon([(x+math.cos(-math.pi/2+rot+i*math.pi/n)*(r if i%2==0 else r*k),y+math.sin(-math.pi/2+rot+i*math.pi/n)*(r if i%2==0 else r*k)) for i in range(2*n)],fill=f)
deg=W/(L1-L0)
def flag(n):  # lienzo completo con la bandera colocada sobre el país
    if n in('China','Hong Kong','Macao','Russia') and not NK:return None
    if n not in('China','Hong Kong','Macao','Russia','Ukraine','Japan','South Korea','North Korea','Taiwan','Philippines','United States of America') and not(n_=='golfo' and n in('Iran','Israel')):return None
    im=Image.new('RGB',(W,H),(245,245,245));d=ImageDraw.Draw(im);R=lambda a,b,c,e,f:d.rectangle([*px((a,b)),*px((c,e))],fill=f)
    if A41 and n in('South Korea','North Korea','Taiwan'):return im
    if n in('China','Hong Kong','Macao'):
        im.paste((222,41,16),[0,0,W,H])
        for a,b,r,q in (((118.6,44.6,.95,0),(120.6,45.6,.33,.4),(121.6,44.7,.33,.1),(121.4,43.5,.33,-.1),(120.0,42.7,.33,-.4)) if n_=='corea' else ((92,38.5,5.4,0),(101.8,40.6,1.6,.4),(106,37.9,1.6,.1),(106,33.9,1.6,-.1),(101.8,31,1.6,-.4))):x,y=px((a,b));star(d,x,y,r*deg,(255,222,0),5,.382,q)
    if n=='Russia':
        for a,b,c in (((60,47.2,(245,)*3),(47.2,45.0,(0,57,166)),(45.0,30,(213,43,30))) if n_=='corea' else ((85,63,(245,)*3),(63,55,(0,57,166)),(55,30,(213,43,30)))):R(-180,a,180,b,c)
    if n=='Ukraine':R(0,70,60,48.6,(0,91,187));R(0,48.6,60,30,(255,213,0))
    if n=='Japan':
        for c,r in(((138.4,36.2),1.9),((143.0,43.4),1.0),((130.9,32.6),.75)):
            x,y=px(c);r*=deg;d.ellipse([x-r,y-r,x+r,y+r],fill=(200,10,40))
    if n=='South Korea':
        x,y=px((127.8,36.3));r=1.05*deg;d.pieslice([x-r,y-r,x+r,y+r],180,360,fill=(205,30,50));d.pieslice([x-r,y-r,x+r,y+r],0,180,fill=(10,70,160));q=r/2;d.ellipse([x-r,y-q,x,y+q],fill=(205,30,50));d.ellipse([x,y-q,x+r,y+q],fill=(10,70,160))
    if n=='North Korea':
        R(123,44,132,41.6,(20,80,170));R(123,41.6,132,41.35,(245,)*3);R(123,41.35,132,38.95,(205,40,45));R(123,38.95,132,38.75,(245,)*3);R(123,38.75,132,37,(20,80,170));x,y=px((126.6,40.1));r=.85*deg;d.ellipse([x-r,y-r,x+r,y+r],fill=(245,)*3);star(d,x,y,r*.9,(205,40,45))
    if n=='Taiwan':  # azul de su bandera (el rojo se confundía con China); la bandera completa va en círculo junto al nombre
        im.paste((22,74,225),[0,0,W,H])
    if n=='Philippines':
        R(115,22,128,12.4,(0,70,190));R(115,12.4,128,3,(215,25,45));d.polygon([px((116.4,19.5)),px((123.4,12.4)),px((116.4,5))],fill=(245,)*3);x,y=px((120.9,14.6));star(d,x,y,.95*deg,(255,200,20),8,.5)
    if n=='Iran':
        R(40,45,66,34.9,(35,159,64));R(40,34.9,66,30.4,(245,)*3);R(40,30.4,66,20,(218,0,0));x,y=px((54.2,32.7));r=.95*deg
        for q in(-1,1):d.arc([x-r+q*.0,y-r,x+r,y+r],*((300,420) if q>0 else (120,240)),fill=(218,0,0),width=int(.24*deg));d.arc([x-r*.55,y-r*.9,x+r*.55,y+r*.9],*((290,430) if q>0 else (110,250)),fill=(218,0,0),width=int(.2*deg))
        d.rectangle([x-.09*deg,y-1.05*deg,x+.09*deg,y+.95*deg],fill=(218,0,0))
    if n=='Israel':
        R(33,33.05,37,32.75,(0,56,184));R(33,30.3,37,30.0,(0,56,184));x,y=px((34.95,31.45));r=.42*deg
        for q in(0,1):d.polygon([(x+r*math.sin(a+q*math.pi),y-r*math.cos(a+q*math.pi)) for a in(0,2.0944,4.18879)],outline=(0,56,184),width=int(.09*deg))
    if n.startswith('United') and n_!='golfo':
        for i in range(13):R(230,50-i*2,297,48-i*2,(190,30,50) if i%2==0 else (245,)*3)
        for i in range(7):R(168,72-i*3,230,70.5-i*3,(190,30,50))  # Alaska a rayas
        R(230,50,247,37,(45,55,120))
        for i in range(5):
            for j in range(4):x,y=px((233+i*3.1,47.6-j*2.9));star(d,x,y,.85*deg,(255,)*3)
    return im
SO={'Vietnam':(236,170,40),'Laos':(150,110,190),'Cambodia':(80,170,160),'Thailand':(110,140,215),'Myanmar':(170,190,70),'Malaysia':(235,130,60),'Indonesia':(190,150,110),'Brunei':(240,215,70),'Mongolia':(95,165,215),'Russia':(130,150,185),'India':(240,150,80),'Bangladesh':(60,150,100),'Bhutan':(200,120,60),'Canada':(200,150,140),'Mexico':(90,165,110),'Papua New Guinea':(150,120,90)}
PAL=[(200,160,90),(120,170,120),(170,130,180),(210,130,100),(110,160,190),(190,185,110),(150,140,120)]
SO.update({'Iran':(70,165,95),'Saudi Arabia':(35,120,70),'Iraq':(205,175,95),'Kuwait':(120,160,205),'Qatar':(140,40,75),'United Arab Emirates':(225,95,70),'Oman':(200,120,60),'Pakistan':(60,130,90),'Yemen':(180,150,120)}) if n_ in('petro','petg','rus','golfo') else 0
col=Image.new('RGB',(W,H));al=Image.new('L',(W,H));ln=Image.new('L',(W,H));da,dl=ImageDraw.Draw(al),ImageDraw.Draw(ln)
for g in T['objects']['countries']['geometries']:
    if g['type'] is None or 'arcs' not in g:continue
    n=g['properties']['name'];F=flag(n);C=SO.get(n)
    if n_ in('petro','petg','pacg','rus','corea','golfo') and C is None and F is None:C=PAL[sum(map(ord,n))%len(PAL)]
    if (n in('China','Hong Kong','Macao') and not NK) or (F is None and C is None):continue
    m=Image.new('L',(W,H));d=ImageDraw.Draw(m)
    for p in([g['arcs']] if g['type']=='Polygon' else g['arcs']):
        for j,r in enumerate(p):
            c=ring(r)
            if (L1>180 or NK) and max(q[0] for q in c)-min(q[0] for q in c)>300:c=[(q[0]+360 if q[0]<0 else q[0],q[1]) for q in c]
            elif L1>180 and sum(q[0] for q in c)/len(c)<L0-20:c=[(q[0]+360,q[1]) for q in c]
            xs=[q[0] for q in c];ys=[q[1] for q in c]
            if max(xs)<L0-1 or min(xs)>L1+1 or max(ys)<A1-1 or min(ys)>A0+1:continue
            if NK and n=='Russia' and min(xs)>32 and max(xs)<37 and min(ys)>44 and max(ys)<46.6:CRIMEA=[px(q) for q in c];dl.line(CRIMEA+[CRIMEA[0]],fill=255,width=4);continue
            c=[px(q) for q in c];d.polygon(c,fill=(255 if F else 190) if j==0 else 0);dl.line(c+[c[0]],fill=255,width=6 if F else 4,joint='curve')
    col.paste(F if F else C,(0,0,W,H),m.point(lambda v:255 if v else 0)) if F is None else col.paste(F,(0,0),m);al.paste(m,(0,0),m.point(lambda v:255 if v else 0))
if NK and 'CRIMEA' in globals():ImageDraw.Draw(col).polygon(CRIMEA,fill=(255,213,0));da.polygon(CRIMEA,fill=255)
k=(W//2,H//2);l=np.asarray(ln.resize(k,Image.LANCZOS)).astype(np.float32)/255;c=np.asarray(col.resize(k,Image.LANCZOS)).astype(np.float32);a=np.asarray(al.resize(k,Image.LANCZOS)).astype(np.float32)
c=c*(1-l[...,None])+255*l[...,None];a=np.maximum(a,l*255)
# PNG sin alfa premultiplicado: color relleno también fuera del país para que no salga borde negro
Image.fromarray(np.dstack([c,a*0+255]).clip(0,255).astype(np.uint8)[...,:3]).save(f'assets/crc_{n_}{"41" if A41 else ""}_pais.png');Image.fromarray(a.clip(0,255).astype(np.uint8)).save(f'assets/crc_{n_}{"41" if A41 else ""}_paisa.png');print('ok',n_,k)
