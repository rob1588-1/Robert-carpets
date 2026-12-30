# Caracas: relieve real (Terrarium), satelite HLS, mascara urbana, luces y edificios procedurales donde el satelite muestra ciudad
import numpy as np,base64,json,math
from PIL import Image,ImageFilter,ImageDraw
OUT='/home/user/Robert-carpets/studio/'
def bl(x,s):
  m=x.max() or 1;return np.asarray(Image.fromarray((np.clip(x/m,0,1)*255).astype('uint8')).filter(ImageFilter.GaussianBlur(s))).astype('f4')/255*m
sat=Image.open('sat.jpg').convert('RGB');a=np.asarray(sat).astype('f4');N=2048
D=np.load('D.npy');px=.28*110600/N;gy,gx=np.gradient(D,px);sl=np.hypot(gx,gy)
r,g,b=a[...,0],a[...,1],a[...,2];br=a.mean(2);bs=bl(br,2);va=bl(np.abs(br-bl(br,3)),5)
u=((bl(r,2)>bl(g,2)*.985)&(bs>88)&(bs<190)&(D>2)).astype('f4')
ub=np.clip((bl(u,4)-.4)/.35,0,1)*np.clip((.42-bl(sl,2))/.2,0,1)*np.clip((va-4)/4,0,1)
Image.fromarray((ub*255).astype('uint8')).resize((700,700)).save('ub.png');print('urb',ub.mean(),'va',np.percentile(va,[20,50,80]))
rs=np.random.RandomState(5)
# coordenadas locales: 1 unidad = 100 m, origen lon -66.90 lat 10.50
KX=math.cos(math.radians(10.5))*1113.20;KZ=1106.0
def at(M,lon,lat):
  i=np.clip(((lon+67.04)/.28*N).astype(int),0,N-1);j=np.clip(((10.66-lat)/.28*N).astype(int),0,N-1);return M[j,i]
# --- luces globales (dos canales: R calido, G blanco)
L=np.zeros((N,N),'f4');Lw=np.zeros((N,N),'f4');q=rs.rand(N,N)
L[q<ub*.16]=1;Lw[(q>.95)&(q<.95+ub*.03)]=1
glow=bl(ub,6)
G=np.stack([np.clip(bl(L,.7)*2.2+0*glow,0,1),np.clip(bl(Lw,.7)*2.2,0,1),glow],2)
Image.fromarray((G*255).astype('uint8')).save(OUT+'assets/ccs_luces.png')
sat.save(OUT+'assets/ccs_sat.jpg',quality=90)
# --- manzanas y edificios del centro
lo0,lo1,la0,la1=-66.955,-66.825,10.535,10.462
B=[];S=1.05
W,H=4096,int(4096*((la0-la1)*KZ)/((lo1-lo0)*KX));st=Image.new('L',(W,H));wh=Image.new('L',(W,H));dr=ImageDraw.Draw(st);dw=ImageDraw.Draw(wh)
sx=W/((lo1-lo0)*KX);X0=(lo0+66.90)*KX;Z0=-(la0-10.5)*KZ
def ll(x,z):return x/KX-66.90,10.5-z/KZ
T=[(-66.8995,10.4995,2.2),(-66.905,10.504,1.2),(-66.883,10.492,1.3),(-66.853,10.493,1.6),(-66.869,10.4935,1.4),(-66.848,10.50,1.1),(-66.915,10.507,1.1)]
R=95
SD=[(rs.uniform(-62,84),rs.uniform(-40,44),math.radians(rs.uniform(-32,32)),rs.uniform(.92,1.25)) for _ in range(26)]+[(0,0,math.radians(5),1.05),(6,-14,math.radians(-7),1.0),(16,-6,math.radians(12),1.1)]
def near(x,z):return min(range(len(SD)),key=lambda k:(SD[k][0]-x+3*math.sin(z*.35))**2+(SD[k][1]-z+3*math.cos(x*.3))**2)
CELL=[(k,i,j) for k in range(len(SD)) for i in range(-45,45) for j in range(-45,45)]
for (kd,i,j) in CELL:
  ox,oz,ang,S=SD[kd];ca,sa=math.cos(ang),math.sin(ang)
  cx,cz=(i+.5)*S,(j+.5)*S;x=ox+cx*ca-cz*sa;z=oz+cx*sa+cz*ca;lon,lat=ll(x,z)
  if not(lo0<lon<lo1 and la1<lat<la0) or near(x,z)!=kd:continue
  v=float(at(ub,np.array(lon),np.array(lat)))
  if v<.35:continue
  # calles alrededor de la manzana: farolas
  main=(i%6==0) or (j%5==0)
  for (p0,p1,mm) in [((i,j),(i+1,j),j%5==0),((i,j),(i,j+1),i%6==0)]:
   n=9 if mm else 5
   for k in range(n):
    f=(k+.5)/n;ax=(p0[0]+(p1[0]-p0[0])*f)*S;az=(p0[1]+(p1[1]-p0[1])*f)*S;X=(ox+ax*ca-az*sa-X0)*sx;Y=(oz+ax*sa+az*ca-Z0)*sx;w=2.4 if mm else 1.5
    (dw if (mm and rs.rand()<.25) else dr).ellipse([X-w,Y-w,X+w,Y+w],fill=255 if mm else int(110+rs.rand()*90))
  ct=max([k*math.exp(-(((lon-a1)*KX)**2+((lat-b1)*KZ)**2)/ (6.5**2)) for a1,b1,k in T])
  for (dx,dz) in [(-.23,-.23),(.23,-.23),(-.23,.23),(.23,.23)]:
   if rs.rand()>.80*v+.05:continue
   ux,uz=cx+dx+rs.uniform(-.03,.03),cz+dz+rs.uniform(-.03,.03);X=ox+ux*ca-uz*sa;Z=oz+ux*sa+uz*ca;lo,la=ll(X,Z)
   t=rs.rand();h=rs.uniform(.10,.24)
   if t<.30+.25*ct:h=rs.uniform(.3,.65)
   if t<.05+.16*ct:h=rs.uniform(.6,1.05)*(1+.35*ct)
   w1,w2=rs.uniform(.2,.38),rs.uniform(.2,.38)
   if h>.6:w1,w2=rs.uniform(.17,.27),rs.uniform(.17,.27)
   Y0=float(at(D,np.array(lo),np.array(la)))/100;B.append((X,Y0,Z,w1,h,w2,ang))
   if h>.55 and rs.rand()<.75:B.append((X,Y0+h,Z,w1*rs.uniform(.4,.7),h*rs.uniform(.06,.2),w2*rs.uniform(.4,.7),ang)) # azotea escalonada
   if h>.45 and rs.rand()<.6:B.append((X,Y0,Z,min(w1*1.6,.44),rs.uniform(.08,.14),min(w2*1.6,.44),ang)) # base ancha
# Parque Central: dos torres de 225 m
for k in (-.55,.55):
  X=(-66.8995+66.90)*KX+k;Z=-(10.4990-10.5)*KZ;B.append((X,float(at(D,np.array(-66.8995),np.array(10.4990)))/100,Z,.42,2.25,.42,math.radians(5)))
B=np.array(B,'f4');print('edificios',len(B),'max',B[:,4].max())
st=np.asarray(st.filter(ImageFilter.GaussianBlur(1.0)));wh=np.asarray(wh.filter(ImageFilter.GaussianBlur(1.0)))
gl=np.asarray(Image.fromarray(np.maximum(st,wh)).filter(ImageFilter.GaussianBlur(14)))
Image.fromarray(np.stack([st,wh,gl],2)).save(OUT+'assets/ccs_calles.png')
M=384;d=np.asarray(Image.fromarray(D).resize((M,M),Image.LANCZOS));d=np.clip(d,0,None)
js='window.CCS={n:%d,dem:"%s",b:"%s",hero:%s};'%(M,base64.b64encode((d*10).astype('<u2').tobytes()).decode(),base64.b64encode(B.astype('<f4').tobytes()).decode(),json.dumps([X0,Z0,(lo1-lo0)*KX,(la0-la1)*KZ]))
open(OUT+'scenes3d/ccs_data.js','w').write(js);print(W,H,len(js))
