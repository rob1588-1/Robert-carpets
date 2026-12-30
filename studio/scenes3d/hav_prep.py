# La Habana 3D: Sentinel-2 10 m (2026-01-04, Copernicus) + infrarrojo para la linea de costa exacta + relieve Terrarium -> texturas, farolas y edificios
# Uso: cd <carpeta con sat.jpg nir.npy D.npy>; python3 hav_prep.py   (1 unidad = 100 m, origen lon -82.34 lat 23.14, +z = sur)
import numpy as np,base64,json,math
from PIL import Image,ImageFilter,ImageDraw
from scipy import ndimage as nd
OUT='/home/user/Robert-carpets/studio/'
LO0,LO1,LA0,LA1,OLO,OLA=-82.42,-82.28,23.20,23.08,-82.34,23.14
KX=math.cos(math.radians(23.14))*1113.2;KZ=1107.5
a=np.asarray(Image.open('sat.jpg').convert('RGB')).astype('f4');H,W=a.shape[:2];nir=np.load('nir.npy').astype('f4');D=np.clip(nd.zoom(np.load('D.npy'),(H/1024,W/1024),order=1),0,None);D=nd.gaussian_filter(D,4)
w=nir<700;lb,n=nd.label(w);sz=nd.sum(w,lb,range(1,n+1));keep=np.zeros(n+1,bool);keep[1:]=sz>2500;water=keep[lb]
land=(nd.gaussian_filter((~water).astype('f4'),.8))
r,g,b=a[...,0],a[...,1],a[...,2];br=a.mean(2);red=r*12;ndvi=(nir-red)/(nir+red+1)
va=nd.gaussian_filter(np.abs(br-nd.gaussian_filter(br,3)),5)
u=((ndvi<.34)&(br>45)&~water).astype('f4');ub=np.clip((nd.gaussian_filter(u,4)-.30)/.35,0,1)*np.clip((va-3)/5,0,1)*nd.binary_erosion(~water,iterations=3);print('urbano',ub.mean(),'agua',water.mean())
rs=np.random.RandomState(5)
px=lambda x:(x/KX+OLO-LO0)/(LO1-LO0)*W;py=lambda z:(LA0-(OLA-z/KZ))/(LA0-LA1)*H
def at(M,x,z):return float(M[int(np.clip(py(z),0,H-1)),int(np.clip(px(x),0,W-1))])
# luces lejanas
q=rs.rand(H,W);L=((q<ub*.10)).astype('f4');Lw=((q>.96)&(q<.96+ub*.02)).astype('f4');glow=nd.gaussian_filter(ub,7)
Image.fromarray((np.clip(np.stack([nd.gaussian_filter(L,.7)*2.2,nd.gaussian_filter(Lw,.7)*2.2,glow],2),0,1)*255).astype('uint8')).save(OUT+'assets/hav_luces.png')
Image.fromarray(np.dstack([a,np.clip(land,0,1)*255]).astype('uint8')).save(OUT+'assets/hav_sat.png')
# orientacion real de las calles (tensor de estructura de orden 4)
gy,gx=np.gradient(nd.gaussian_filter(br,.8));c=(gx+1j*gy)**4/(np.abs(gx+1j*gy)**3+1e-3);O=nd.gaussian_filter(c.real,34)+1j*nd.gaussian_filter(c.imag,34)
X0,X1,Z0,Z1=(LO0-OLO)*KX,(LO1-OLO)*KX,-(LA0-OLA)*KZ,-(LA1-OLA)*KZ
SD=[]
for x in np.arange(X0+4,X1,11):
  for z in np.arange(Z0+4,Z1,11):
    x1,z1=x+rs.uniform(-3,3),z+rs.uniform(-3,3)
    if at(ub,x1,z1)<.1 and at(glow,x1,z1)<.15:continue
    j,i=int(np.clip(py(z1),0,H-1)),int(np.clip(px(x1),0,W-1));SD.append((x1,z1,np.angle(O[j,i])/4,rs.uniform(.92,1.12)))
P=np.array([(s[0],s[1]) for s in SD]);near=lambda x,z:int(np.argmin((P[:,0]-x)**2+(P[:,1]-z)**2))
TW,TH=4096,int(4096*(Z1-Z0)/(X1-X0));st=Image.new('L',(TW,TH));wh=Image.new('L',(TW,TH));dr=ImageDraw.Draw(st);dw=ImageDraw.Draw(wh);sx=TW/(X1-X0)
T=[(-82.383,23.1395,1.7),(-82.395,23.134,1.4),(-82.401,23.128,1.0),(-82.366,23.139,.9),(-82.357,23.137,.7)]
tx=lambda p,q:((LO0+p*(LO1-LO0)/2048-OLO)*KX,-(LA0-q*(LA0-LA1)/1902-OLA)*KZ)
# cuatro almacenes del astillero de Casablanca (medidos sobre la imagen satelital)
SHED=[]
for (x0,y0,x1,y1) in [(1254.5,855.5,1267.5,867.5),(1256,870,1269,886),(1271,876,1285,886.5),(1287,876,1308,887)]:
  A=tx(x0,y0);B_=tx(x1,y1);SHED.append([(A[0]+B_[0])/2,(A[1]+B_[1])/2,B_[0]-A[0],B_[1]-A[1]])
B=[]
for kd,(ox,oz,ang,S) in enumerate(SD):
  ca,sa=math.cos(ang),math.sin(ang)
  for i in range(-10,10):
    for j in range(-10,10):
      cx,cz=(i+.5)*S,(j+.5)*S;x=ox+cx*ca-cz*sa;z=oz+cx*sa+cz*ca
      if not(X0<x<X1 and Z0<z<Z1) or near(x,z)!=kd:continue
      v=at(ub,x,z)
      if v<.2:continue
      for (p0,p1,mm) in [((i,j),(i+1,j),j%4==0),((i,j),(i,j+1),i%5==0)]:
        for k in range(6 if mm else 4):
          f=(k+.5)/(6 if mm else 4);ax=(p0[0]+(p1[0]-p0[0])*f)*S;az=(p0[1]+(p1[1]-p0[1])*f)*S;xx,zz=ox+ax*ca-az*sa,oz+ax*sa+az*ca
          if at(land,xx,zz)<.9:continue
          X=(xx-X0)*sx;Y=(zz-Z0)*sx;ww=1.7 if mm else 1.1;(dw if (mm and rs.rand()<.25) else dr).ellipse([X-ww,Y-ww,X+ww,Y+ww],fill=255 if mm else int(100+rs.rand()*90))
      lon,lat=x/KX+OLO,OLA-z/KZ;ct=max(k*math.exp(-(((lon-a1)*KX)**2+((lat-b1)*KZ)**2)/7.5**2) for a1,b1,k in T)
      for dx,dz in [(-.23,-.23),(.23,-.23),(-.23,.23),(.23,.23)]:
        if rs.rand()>.72*v+.05:continue
        ux,uz=cx+dx*S+rs.uniform(-.03,.03),cz+dz*S+rs.uniform(-.03,.03);X=ox+ux*ca-uz*sa;Z=oz+ux*sa+uz*ca
        if at(land,X,Z)<.98 or any(abs(X-s[0])<s[2]/2+.5 and abs(Z-s[1])<s[3]/2+.5 for s in SHED):continue
        h=rs.uniform(.07,.17);t=rs.rand()
        if t<.10+.3*ct:h=rs.uniform(.18,.34)
        if t<.10*ct:h=rs.uniform(.45,1.0)
        w1,w2=(rs.uniform(.17,.25),rs.uniform(.17,.25)) if h>.4 else (rs.uniform(.22,.40),rs.uniform(.22,.40))
        B.append((X,at(D,X,Z)/100+.05,Z,w1,h,w2,ang))
B=np.array(B,'f4');print('edificios',len(B))
f=lambda im:np.asarray(im.filter(ImageFilter.GaussianBlur(.9)));s1,s2=f(st),f(wh);gl=np.asarray(Image.fromarray(np.maximum(s1,s2)).filter(ImageFilter.GaussianBlur(9)))
Image.fromarray(np.stack([s1,s2,gl],2)).save(OUT+'assets/hav_calles.png')
M=384;d=np.clip(nd.zoom(D,(M/H,M/W),order=1),0,None)+5
js='window.CCS={n:%d,dem:"%s",b:"%s",hero:%s,shed:%s};'%(M,base64.b64encode((d*10).astype('<u2').tobytes()).decode(),base64.b64encode(B.astype('<f4').tobytes()).decode(),json.dumps([X0,Z0,X1-X0,Z1-Z0]),json.dumps(SHED))
open(OUT+'scenes3d/hav_data.js','w').write(js);print(len(js),SHED)
