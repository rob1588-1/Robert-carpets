# Boca del rio Tumen: satelite Sentinel-2 (2026-09-12, Copernicus) + relieve Terrarium + frontera geoBoundaries -> assets/tum_*
# (antes: tum.py baja tumen/sat.png, nir.npy y alt.npy)
import numpy as np,json,cv2
from skimage.graph import route_through_array as rta
E=(130.24,42.10,131.14,42.72);A='/home/user/Robert-carpets/studio/assets/'
im=cv2.imread('tumen/sat.png').astype('f4');n=np.load('tumen/nir.npy');H=np.load('tumen/alt.npy').astype('f4');NY,NX=n.shape
f=lambda c:((c[0]-E[0])/(E[2]-E[0])*NX,(E[3]-c[1])/(E[3]-E[1])*NY);g=lambda x,y:(E[3]-y/NY*(E[3]-E[1]),E[0]+x/NX*(E[2]-E[0]))
B=lambda q,s:cv2.GaussianBlur(q.astype('f4'),(0,0),s)
# costura entre las dos imagenes
from rasterio.warp import transform
lo,la=transform('EPSG:32652','EPSG:4326',[602000,700000],[4690200,4690200]);(x0,y0),(x1,y1)=f((lo[0],la[0])),f((lo[1],la[1]));p=[(y1-y0)/(x1-x0),0];p[1]=y0-p[0]*x0
xx=np.arange(NX,dtype='f4')[None,:];yy=np.arange(NY,dtype='f4')[:,None];Y=np.polyval(p,xx);print('costura',p)
w0=n<900;dy=yy-Y
for wat in(True,False):
    m=w0==wat;U=m&(dy>-130)&(dy<-5);D=m&(dy>5)&(dy<130)
    for c in range(3):
        k=(im[...,c][U].mean()+5)/(im[...,c][D].mean()+5);F=np.where(dy>0,(k-1)*np.exp(-np.maximum(dy,0)/2200.)+1,1);im[...,c]=np.where(m,(im[...,c]+5)*F-5,im[...,c]);print(wat,c,round(float(k),3))
im=np.clip((np.clip(im,0,255)/255)**.74*262,0,255)
lb_n,lb,st,_=cv2.connectedComponentsWithStats(w0.astype('u1'));w=(st[:,4]>300)[lb]&w0
L=[c for G in [json.load(open('geom/PRK.json'))['features'][0]['geometry']] for q in (G['coordinates'] if G['type']=='MultiPolygon' else [G['coordinates']]) for r in q for c in [r]]
pk=max(L,key=lambda r:sum(130.2<c[0]<130.6 and 42.5<c[1]<43 for c in r));pk=[f(c) for c in (pk[:-1] if pk[0]==pk[-1] else pk)]
j=int(np.argmin([np.hypot(a-1940,b-1690) for a,b in pk]));u=pk[j:]+pk[:j];v=[u[0]]+u[1:][::-1];u=min((u,v),key=lambda q:q[6][1]);pk=[]
for c in u:
    pk.append(c)
    if c[1]<-60 or c[0]<-60:break
pk=pk[::-1]
k=6;s=w[::k,::k];d=cv2.distanceTransform(s.astype('u1'),cv2.DIST_L2,5);cost=np.where(s,1+14/np.maximum(d,.5),90.)
a=pk[-1];print('empalme',a);m=f((130.6995,42.2914));P,_=rta(cost,(int(a[1]/k),int(a[0]/k)),(int(m[1]/k),int(m[0]/k)),fully_connected=True,geometric=True)
P=np.array(P,'f4')*k;ker=np.hanning(41);ker/=ker.sum();P=np.stack([np.convolve(np.pad(P[:,i],20,mode='edge'),ker,'valid') for i in(0,1)],1)
t=f((130.638,42.418));i=int(np.argmin((P[:,1]-t[0])**2+(P[:,0]-t[1])**2));print('triple',g(P[i,1],P[i,0]),len(P))
ax=pk+[(float(q[1]),float(q[0])) for q in P]
fill=lambda poly:cv2.fillPoly(np.zeros((NY,NX),'u1'),[np.array(poly).astype('i4')],1)==1
nk=fill([(ax[0][0],-9)]+ax+[(ax[-1][0]+14,NY+9),(-9,NY+9),(-9,-9)])
R=json.load(open('geom/RUS.json'))['features'][0]['geometry'];rs=[q[0] for q in (R['coordinates'] if R['type']=='MultiPolygon' else [R['coordinates']])]
ring=max(rs,key=lambda r:sum(130.4<c[0]<131 and 42.2<c[1]<42.6 for c in r));ru=fill([f(c) for c in ring if 129<c[0]<133 and 41<c[1]<45])
q=[(P[j,1],P[j,0]) for j in range(i,len(P))];below=fill(q+[(q[-1][0],NY),(NX,NY),(NX,q[0][1])])
K=np.ones((7,7),'u1');ch=(~nk)&~(ru|below);ch=cv2.morphologyEx(ch.astype('u1'),cv2.MORPH_OPEN,K)
_,lb=cv2.connectedComponents(ch);j=40;chn=lb==lb[int(P[j,0]),int(P[j,1])+70];assert lb[int(P[j,0]),int(P[j,1])+70]>0
_,lb=cv2.connectedComponents(w.astype('u1'));sea=lb==lb[NY-9,NX-9]
riv=cv2.polylines(np.zeros((NY,NX),'u1'),[np.array(ax[len(pk):]).astype('i4')],False,1,60)==1
mx,my=q[-1];gx,gy=np.meshgrid(np.arange(NX),np.arange(NY));riv=riv&w&(np.hypot(gx-mx,gy-my)>26);sea=sea&~riv
S=(2800,2610);H=np.where(w,np.clip(H,0,3),np.clip(H,0,None));H=np.where(sea,0,H);H=B(H,3);h=cv2.resize(H,S,interpolation=cv2.INTER_AREA);hv=np.clip(h/1200*65535,0,65535).astype('u2')
cv2.imwrite(A+'tum_h.png',np.dstack([np.zeros(hv.shape,'u1'),(hv&255).astype('u1'),(hv>>8).astype('u1')]))
M=np.dstack([B(sea,1.5)*255,B((~nk)&~chn,3)*255,B(chn,3)*255]).clip(0,255).astype('u1');cv2.imwrite(A+'tum_m.png',cv2.resize(np.ascontiguousarray(M),S,interpolation=cv2.INTER_AREA))
pr=np.zeros((NY,NX),'u1')
for j in range(len(P)-1):cv2.line(pr,(int(P[j,1]),int(P[j,0])),(int(P[j+1,1]),int(P[j+1,0])),int(40+200*j/len(P)),90)
RR=np.dstack([np.zeros_like(pr),pr,(B(riv,1.5)*255).astype('u1')]);cv2.imwrite(A+'tum_r.png',cv2.resize(RR,S,interpolation=cv2.INTER_AREA))  # rojo = rio, verde = avance (40..240)
u=im+.5*(im-B(im,2));cv2.imwrite(A+'tum_day.jpg',np.clip(u,0,255).astype('u1'),[1,90])
js={'E':E,'rio':[[round(float(v),5) for v in g(P[j,1],P[j,0])] for j in range(0,len(P),8)],'i3':i//8,'arr':[[round(float(v),5) for v in g(*c)] for c in pk]}
open(A+'../scenes3d/tum_data.js','w').write('const TUM='+json.dumps(js)+';\n')
L=[np.hypot((a[1]-b[1])*82.2,(a[0]-b[0])*111.1) for a,b in zip(js['rio'][js['i3']:],js['rio'][js['i3']+1:])];print('km por el rio',sum(L),js['rio'][-1])
o=im.copy();o[chn]=o[chn]*.5+np.array([0,0,120]);z=(~nk)&~chn&~sea;o[z]=o[z]*.6+np.array([90,40,0]);o[sea]*=.5;cv2.polylines(o,[np.array(ax).astype('i4')],False,(0,255,255),8);o[riv]=(255,255,255);cv2.imwrite('tumen/v4.jpg',cv2.resize(o,(1400,1305)))
