# Mapa con relieve real para la serie «cerco» (16:9). NASA Blue Marble / Black Marble (GIBS) + relieve y fondo marino Terrarium (AWS).
# uso: python3 scenes3d/cerco_prep.py ancho|taiwan   -> assets/crc_<n>_{day,night,h}
import sys,io,math,urllib.request,time
import numpy as np
from PIL import Image,ImageFilter
from concurrent.futures import ThreadPoolExecutor
UA={'User-Agent':'MapResearchBot/1.0'}
CF={'golfo':(18,80,56,-5,7600,7,1.0),'rus':(18,180,74,4,8192,6,1.4),'corea':(115,137,46.5,32,5000,8,.75),'pacg':(70,300,72,-40,8192,6,1.6),'petg':(10,165,62,-32,8192,6,1.3),'ryukyu':(121.5,131.5,29.5,22.5,4500,8,.5),'ancho':(96,156,50,-3,6000,7,1.0),'taiwan':(117,125,27,20.6,4000,9,.55),'hawai':(-158.9,-157.1,22.0,20.9,4000,11,.25),'petro':(34,142,46,-12,6400,6,1.3),'pacam':(104,262,60,-6,6400,6,1.6),'pacifico':(104,246,60,-6,6000,6,1.6)}  # pacifico cruza el meridiano 180
n=sys.argv[1];L0,L1,A0,A1,Wp,Z,ZF=CF[n]
my=lambda a:math.degrees(math.log(math.tan(math.pi/4+math.radians(a)/2)))
Hp=round(Wp*(my(A0)-my(A1))/(L1-L0));print(Wp,Hp)
def get(u):
    for k in range(5):
        try:return urllib.request.urlopen(urllib.request.Request(u,headers=UA),timeout=60).read()
        except Exception as e:err=e;time.sleep(1.5*(k+1))
    raise err
M=20037508.342789/180
def gibs(layer,fmt='image/jpeg'):
    out=Image.new('RGB',(Wp,Hp));nx=ny=3;XS=[Wp*i//3 for i in range(4)] if L1<=180 else [round(Wp*k/(L1-L0)) for k in (0,(180-L0)/3,(180-L0)*2/3,180-L0,180-L0+(L1-180)/2)]+[Wp] if n=='pacg' else [0]+[round(Wp*k/(L1-L0)) for k in (38,76,76+(L1-180)/2)]+[Wp]
    def one(q):
        i,j=q;x0,x1=XS[i],XS[i+1];wr=360 if L0+(L1-L0)*(x0+1)/Wp>180 else 0;y0,y1=Hp*j//ny,Hp*(j+1)//ny
        f=lambda x:max(-180,min(180,L0+(L1-L0)*x/Wp-wr))*M;g=lambda y:(my(A0)-(my(A0)-my(A1))*y/Hp)*M
        u=f'https://gibs.earthdata.nasa.gov/wms/epsg3857/best/wms.cgi?SERVICE=WMS&REQUEST=GetMap&VERSION=1.3.0&LAYERS={layer}&STYLES=&FORMAT={fmt}&CRS=EPSG:3857&WIDTH={x1-x0}&HEIGHT={y1-y0}&BBOX={f(x0)},{g(y1)},{f(x1)},{g(y0)}'
        return (x0,y0),Image.open(io.BytesIO(get(u))).convert('RGB')
    with ThreadPoolExecutor(4) as ex:
        for p,im in ex.map(one,[(i,j) for i in range(len(XS)-1) for j in range(ny)]):out.paste(im,p)
    return out
def terr():
    N=2**Z*256;fx=lambda lo:(lo+180)/360*N;fy=lambda a:(180-my(a))/360*N
    x0,x1,y0,y1=fx(L0),fx(L1),fy(A0),fy(A1);tx0,tx1,ty0,ty1=int(x0//256),int(x1//256),int(y0//256),int(y1//256)
    A=np.zeros(((ty1-ty0+1)*256,(tx1-tx0+1)*256),np.float32)
    def one(q):
        x,y=q;b=np.asarray(Image.open(io.BytesIO(get(f'https://s3.amazonaws.com/elevation-tiles-prod/terrarium/{Z}/{x%2**Z}/{y}.png'))).convert('RGB')).astype(np.float32);return x,y,b[...,0]*256+b[...,1]+b[...,2]/256-32768
    T=[(x,y) for x in range(tx0,tx1+1) for y in range(ty0,ty1+1)];print(len(T),'teselas')
    with ThreadPoolExecutor(16) as ex:
        for x,y,b in ex.map(one,T):A[(y-ty0)*256:(y-ty0+1)*256,(x-tx0)*256:(x-tx0+1)*256]=b
    im=Image.fromarray(A).transform((Wp,Hp),Image.EXTENT,(x0-tx0*256,y0-ty0*256,x1-tx0*256,y1-ty0*256),Image.BICUBIC);return np.asarray(im)
with ThreadPoolExecutor(3) as ex:
    a=ex.submit(gibs,'BlueMarble_NextGeneration');b=ex.submit(gibs,'VIIRS_Black_Marble');c=ex.submit(terr);day,night,h=a.result(),b.result(),c.result()
if n=='hawai':day=day.filter(ImageFilter.GaussianBlur(11))
if n=='pacg':  # franja negra de Blue Marble junto a los 180 grados: se rellena con el terreno de al lado
    q=np.asarray(day).copy();x0,x1=round((176-L0)/(L1-L0)*Wp),round((181-L0)/(L1-L0)*Wp);w=x1-x0;b=q[:,x0:x1].max(2)<14;q[:,x0:x1][b]=q[:,x0-w:x0][b];day=Image.fromarray(q)
d=np.asarray(day).astype(np.float32)/255
from scipy.ndimage import gaussian_filter
hs=gaussian_filter(h,1.2)
gy,gx=np.gradient(hs);px=(L1-L0)*111320/Wp*.9
def shade(ex):
    nx,ny,nz=-gx*ex/px,-gy*ex/px,np.ones_like(gx);l=np.sqrt(nx*nx+ny*ny+1);L=np.array([-.62,-.55,.56]);L/=np.linalg.norm(L);return (nx*L[0]+ny*L[1]+nz*L[2])/l
sl=shade(7*ZF+1);sb=shade(5*ZF)
# máscara de tierra: relieve > 0, corregida con el color azul de Blue Marble
sea=(hs<=0.5)
sm=np.asarray(Image.fromarray((sea*255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(.9))).astype(np.float32)/255
land=np.clip(d,0,1)**.62*1.02;lum=land.mean(2,keepdims=True);land=lum+(land-lum)*1.18;land=land*np.clip(.35+1.05*sl,.25,1.45)[...,None]
dep=np.clip(-hs,0,8000);u=np.clip(dep/6500,0,1)**.42
st=np.array([[.36,.68,.72],[.12,.46,.60],[.05,.28,.47],[.022,.15,.31],[.012,.085,.20]]);t=np.linspace(0,1,5)
oc=np.stack([np.interp(u,t,st[:,k]) for k in range(3)],-1)*np.clip(.50+.80*sb,.5,1.35)[...,None]
col=land*(1-sm[...,None])+oc*sm[...,None]
Image.fromarray((np.clip(col,0,1)*255).astype(np.uint8)).save(f'assets/crc_{n}_day.jpg',quality=92)
night.save(f'assets/crc_{n}_night.jpg',quality=90)
hh=np.sqrt(np.clip(hs,0,6400)/6400);Image.fromarray((hh*255).astype(np.uint8)).resize((Wp//4,Hp//4),Image.LANCZOS).filter(ImageFilter.GaussianBlur(1)).save(f'assets/crc_{n}_h.png')
Image.fromarray(((1-sm)*255).astype(np.uint8)).resize((Wp//2,Hp//2),Image.LANCZOS).save(f'assets/crc_{n}_land.png')
if n=='ryukyu':  # fondo del mar al descubierto: relieve submarino completo (0 = -7600 m, 1 = +1600 m) y color de roca/arena
    b=np.clip((hs+7600)/9200,0,1);Image.fromarray((b*65535).astype(np.uint16)).resize((Wp//4,Hp//4),Image.BICUBIC).save(f'assets/crc_{n}_b16.png')
    q=np.asarray(Image.fromarray(b.astype(np.float32)).resize((Wp//4,Hp//4),Image.BICUBIC));q=np.clip(q*65535,0,65535).astype(np.uint16);Image.fromarray(np.stack([q>>8,q&255,q*0],-1).astype(np.uint8)).save(f'assets/crc_{n}_b.png')
    import os;os.remove(f'assets/crc_{n}_b16.png')
    sd=shade(9);t=np.clip(-hs/7000,0,1);cs=np.array([[.80,.74,.58],[.50,.55,.50],[.24,.38,.44],[.12,.24,.36],[.05,.12,.24]]);x=np.array([0,.08,.28,.55,1.])
    fl=np.stack([np.interp(t,x,cs[:,k]) for k in range(3)],-1)*np.clip(.30+1.15*sd,.18,1.6)[...,None];fl=land*(1-sm[...,None])+fl*sm[...,None]
    Image.fromarray((np.clip(fl,0,1)*255).astype(np.uint8)).save(f'assets/crc_{n}_fondo.jpg',quality=92)
print('ok')
