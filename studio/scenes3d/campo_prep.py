# campo de batalla con relieve de verdad: python3 scenes3d/campo_prep.py  (~1 min) -> assets/campo/n0|n1|n2_*.jpg + malla.bin + alt.bin
# barro fotografiado (Poly Haven, CC0) convertido en relieve + cráteres, trinchera, rodadas, charcos, sombras y huecos ya calculados
import numpy as np,cv2,time
from scipy.ndimage import gaussian_filter
T0=time.time();cv2.setNumThreads(2);O='assets/campo/';F=np.float32
SUNA=np.radians(-20);EL=np.radians(13);SD=(np.cos(SUNA),np.sin(SUNA)) # (x,z) hacia el sol
LV=[(-16,-74,90,4096),(-40,-260,300,4096),(-150,-1050,1200,2048)]
ALT={k:cv2.GaussianBlur(cv2.imread(O+k+'_alt.png',-1).astype(F)/65535,(0,0),.8) for k in('hondo','seco','rocoso')}
for k in ALT:ALT[k]-=ALT[k].mean()
rg=np.random.default_rng(7);LAT=[rg.random((512,512)).astype(F) for _ in range(14)]
PADS=[(1.5+i*9.5,-1-i*4.2,3.4) for i in range(5)]+[(-4.3,6.7,2.9)]
GP=[p for p in PADS[:5]]
def axis(x,f,o):
    u=x*f+o;i=np.floor(u).astype(int);t=u-i;t=t*t*t*(t*(t*6-15)+10);return i,t
def noise(X,Z,f,k):
    L=LAT[k%14];i,t=axis(X,f,k*17.3);j,s=axis(Z,f,k*9.1)
    A=L[np.ix_(j%512,i%512)];B=L[np.ix_(j%512,(i+1)%512)];C=L[np.ix_((j+1)%512,i%512)];D=L[np.ix_((j+1)%512,(i+1)%512)]
    t=t[None].astype(F);s=s[:,None].astype(F);return ((A+(B-A)*t)*(1-s)+(C+(D-C)*t)*s)*2-1
def photo(k,X,Z,tam,ang,px):
    a=ALT[k];c,s=np.cos(ang),np.sin(ang);q=1024/tam;im=a
    if px*q>1:im=gaussian_filter(a,px*q*.5,mode='wrap')
    gx,gz=np.meshgrid(X.astype(F),Z.astype(F));u=(gx*c-gz*s)*q%1024;v=(gx*s+gz*c)*q%1024
    return cv2.remap(im,u.astype(F),v.astype(F),cv2.INTER_LINEAR,borderMode=cv2.BORDER_WRAP)
def poly(P,gx,gz):
    d=np.full(gx.shape,1e9,F);S=np.zeros_like(d);sg=np.zeros_like(d);a=0
    for (x0,z0),(x1,z1) in zip(P,P[1:]):
        dx,dz=x1-x0,z1-z0;L=np.hypot(dx,dz);px=gx[0,1]-gx[0,0];f=lambda v,o:int(np.clip((v-o)/px,0,len(gx)))
        sl=np.s_[f(min(z0,z1)-5,gz[0,0]):f(max(z0,z1)+5,gz[0,0]),f(min(x0,x1)-5,gx[0,0]):f(max(x0,x1)+5,gx[0,0])];A,B=gx[sl],gz[sl]
        if A.size:
            t=np.clip(((A-x0)*dx+(B-z0)*dz)/L**2,0,1);q=np.hypot(A-x0-t*dx,B-z0-t*dz);m=q<d[sl];d[sl]=np.where(m,q,d[sl]);S[sl]=np.where(m,a+t*L,S[sl]);sg[sl]=np.where(m,np.sign((A-x0)*dz-(B-z0)*dx),sg[sl])
        a+=L
    return d,S,sg
def spl(P,n=14):
    P=np.array(P,float);P=np.vstack([2*P[0]-P[1],P,2*P[-1]-P[-2]]);o=[]
    for i in range(1,len(P)-2):
        for t in np.linspace(0,1,n,endpoint=False):
            a,b,c,d=P[i-1:i+3];o.append(.5*(2*b+(c-a)*t+(2*a-5*b+4*c-d)*t*t+(3*b-a-3*c+d)*t**3))
    return [tuple(x) for x in o]+[tuple(P[-2])]
TR=[(-5.9,-1.5),(-3.6,-9),(-6.2,-15.5),(-2.2,-22),(-4.4,-29),(2,-36),(0,-45),(9,-54),(7,-66),(18,-80),(17,-96),(34,-112),(36,-130)]
RT=[spl([(1,16),(7,8.5),(15,4.5),(24,1.5),(35,-3.5),(47,-8),(62,-18),(85,-25),(120,-48),(170,-60)]),spl([(12,18),(13.5,9),(11.5,2.8),(13.8,-3),(10.5,-11),(14,-22),(11,-38),(20,-60),(24,-90)])]
# cráteres: los grandes puestos a mano (protagonistas) y el resto al azar
CR=[(6.6,4.6,2.7),(5.6,-11.6,5.2),(17.5,8.2,3.6),(25.5,-.2,4.2),(18.5,-19.5,6.2),(-9.2,3.2,2.0),(.2,-27.5,5.0),(35,-27,7),(12,-34,6.4),(38,-4,4.6),(50,-26,6),(28,-46,8),(-12,-22,4),(-10,-40,7)]
r=np.random.default_rng(12)
def ok(x,z,R,m=1.25):
    if any(np.hypot(x-a,z-b)<R*m+c for a,b,c in PADS):return False
    for a,b in TR:
        if np.hypot(x-a,z-b)<R*.9+2:return False
    return True
for n,(a,b),ext,sep in((130,(.35,1.5),90,.9),(900,(1.2,5.5),300,.8),(1500,(4,11),1200,.7)):
    k=0
    while k<n:
        x=-16+r.random()*ext if ext==90 else -40+r.random()*ext if ext==300 else -150+r.random()*ext;z=16-r.random()*ext if ext==90 else 40-r.random()*ext if ext==300 else 150-r.random()*ext
        R=a+(b-a)*r.random()**2.2;k+=1
        if ext>90 and -16<x<62 and -62<z<16 and R>1.2:continue
        if ok(x,z,R) and all(np.hypot(x-p[0],z-p[1])>sep*(R+p[2]) for p in CR if p[2]>2.2):CR.append((x,z,R))
CR=[(x,z,R,r.integers(1e9),r.random()) for x,z,R in CR]
def level(i):
    x0,z0,S,N=LV[i];px=S/N;X=(x0+(np.arange(N)+.5)*px);Z=(z0+(np.arange(N)+.5)*px);gx,gz=np.meshgrid(X.astype(F),Z.astype(F))
    far=np.clip((np.hypot(gx+5,gz-5)-26)/90,0,1)
    H=noise(X,Z,1/95,0)*5.5*far+noise(X,Z,1/38,1)*(.55+2.0*far)+noise(X,Z,1/13,2)*(.42+.4*far)
    H+=np.clip((gx-gz-420)/500,0,1)**1.3*26*(1+.5*noise(X,Z,1/210,9)) # loma al fondo
    if px<1/4:H+=noise(X,Z,1/4.6,3)*.20+noise(X,Z,1/1.9,4)*.07+noise(X,Z,1/.8,7)*.025
    TY=noise(X,Z,1/17,5)*.5+.5;W=np.zeros_like(H);keep=np.ones_like(H)
    for a,b,c in PADS:keep=np.minimum(keep,np.clip((np.hypot(gx-a,gz-b)-c)/2.4,0,1))
    keep=keep*keep*(3-2*keep);pad=keep
    base=H.copy()
    for a,b,c in PADS:
        ii=np.hypot(gx-a,gz-b)<c+2.6;X1,Z1=np.array([a]),np.array([b]);y=0 if (a,b)==(-4.3,6.7) else float(noise(X1,Z1,1/38,1)[0,0]*.55+noise(X1,Z1,1/13,2)[0,0]*.42);k=np.clip((np.hypot(gx-a,gz-b)-c)/2.4,0,1);k=k*k*(3-2*k);H=H*k+y*(1-k)
    FRE=np.zeros_like(H)
    for (x,z,R,sd,q) in CR:
        if R<px*3:continue
        m=2.6*R;j0,j1=[int(np.clip((v-x0)/px,0,N)) for v in(x-m,x+m)];k0,k1=[int(np.clip((v-z0)/px,0,N)) for v in(z-m,z+m)]
        if j1-j0<4 or k1-k0<4:continue
        sl=np.s_[k0:k1,j0:j1];dx=gx[sl]-x;dz=gz[sl]-z;an=np.arctan2(dz,dx);e=np.random.default_rng(sd);ph=e.random(9)*6.28
        w=1+sum(.085/(k**.55)*np.sin(k*an+ph[k-1]) for k in range(1,9));d=np.hypot(dx,dz)/(R*w)
        D=R*(.46 if R<3 else .40 if R<7 else .30);bowl=np.where(d<1,-D*(1-d**2.1)**1.15,0);ray=.55+.45*np.sin(an*(11+sd%7)+ph[2])*np.sin(an*5+ph[4])
        rim=R*.17*np.exp(-np.abs(d-1.06)**1.5*9)*(.75+.5*ray)+R*.05*np.exp(-np.maximum(d-1,0)*2.2)*(d>1)*ray
        ter=np.where(d<1,np.sin(d*17+ph[3]+np.sin(an*3))*D*.022,0) # capas de tierra en la pared
        o=H[sl];sm=np.clip(1.1-d,0,.75);H[sl]=(o*(1-sm)+float(o[len(o)//2,o.shape[1]//2])*sm)+(bowl+rim+ter)*(.15+.85*pad[sl] if R<3 else 1)
        FRE[sl]=np.maximum(FRE[sl],np.exp(-np.abs(d-1.0)*2.0));
        if R>1.5 and q<.72 and px<.3:POOL.append((i,sl,d,o[len(o)//2,o.shape[1]//2]-D*(.50+.14*q)))
    if i<2:
        m=(gx<60)&(gx>-16)&(gz<4);d,s,g=poly(TR,gx,gz);wv=1+.10*np.sin(s*1.9)+.07*np.sin(s*4.3);dd=d/wv
        wall=np.clip((1.02-dd)/.34,0,1);wall=wall*wall*(3-2*wall);fade=np.clip(s/3.2,0,1)
        H=H*(1-wall*.55)+cv2.GaussianBlur(H,(0,0),1.3/px)*wall*.55-wall*1.95*fade+.62*np.exp(-((dd-1.75)/.52)**2)*fade*(.8+.3*np.sin(s*1.3+g))
        FRE=np.maximum(FRE,np.exp(-((dd-1.7)/.8)**2));POOL.append((i,np.s_[:,:],np.where(wall>.97,0,9),None))
        global TRM
        for P in RT:
            d,s,g=poly(P,gx,gz)
            for c,hw in((1.0,.30),):
                e=np.abs(np.abs(d)-c);b=np.clip(1-e/hw,0,1);b=b*b*(3-2*b);tre=.5+.5*np.sign(np.sin(s*2*np.pi/.19+np.abs(d-c)*9*g))
                nz=.75+.35*np.sin(s*.9)+.2*np.sin(s*2.3);H+=(-b*(.25*nz+.035*tre*(px<.05))+.13*np.exp(-((e-hw-.12)/.11)**2)*nz)*np.clip(d/.3,.0,1)
                FRE=np.maximum(FRE,b*.5)
    am=(.45+.55*pad)*(1-.65*np.clip((np.hypot(gx+10,gz-13)-35)/60,0,1))
    if px<.3:
        a=photo('hondo',X,Z,9.5,.5,px)*.34+photo('hondo',X,Z,2.9,2.1,px)*.15;b=photo('rocoso',X,Z,3.3,1.2,px)*.17;c=photo('seco',X,Z,2.1,.3,px)*.09
        k=np.clip(FRE*1.25,0,1);H+=(a*(1-.45*k)+b*(.25+.75*k)+c)*am
    for (l,sl,d,y) in [p for p in POOL if p[0]==i]:
        h=H[sl]
        if y is None:
            lo=cv2.GaussianBlur(h,(0,0),.5/px);w=(d<1)&(h<lo-.005);W[sl]=np.maximum(W[sl],w*.3)
        else:
            w=(d<1)&(h<y);H[sl]=np.where(w,y,h);W[sl]=np.maximum(W[sl],w)
    if px<.3: # charcos en lo hondo del barro
        lo=cv2.GaussianBlur(H,(0,0),1.1/px);q=lo-H;y=cv2.GaussianBlur(H,(0,0),.35/px)
        gz_,gx_=np.gradient(lo,px);w=(q>.085)&(np.hypot(gx_,gz_)<.085)&(noise(X,Z,1/7.5,6)+.6*noise(X,Z,1/2.7,8)>-.15)&(W<.5)&(pad>.5);w=cv2.morphologyEx(w.astype('u1'),cv2.MORPH_OPEN,np.ones((5,5)))>0;H=np.where(w,np.maximum(H,y-.03),H);W=np.maximum(W,w*.85)
    return H.astype(F),W,FRE,TY,px,x0,z0,N
POOL=[]
def hazlo(i):
    H,W,FRE,TY,px,x0,z0,N=level(i);print('nivel',i,round(time.time()-T0,1),H.min(),H.max(),flush=True)
    gz_,gx_=np.gradient(H,px);n=1/np.sqrt(1+gx_**2+gz_**2);nx,nz=-gx_*n,-gz_*n
    occ=np.full_like(H,-9);s=px*1.2;tg=np.tan(EL)
    while s<(16 if i==0 else 45 if i==1 else 160):
        M=np.float32([[1,0,SD[0]*s/px],[0,1,SD[1]*s/px]]);q=cv2.warpAffine(H,M,(N,N),flags=cv2.INTER_LINEAR|cv2.WARP_INVERSE_MAP,borderMode=cv2.BORDER_REPLICATE)
        np.maximum(occ,(q-H-s*tg)/(s*.055+.03),out=occ);s+=max(px*1.2,s*.035)
    SH=np.clip(.5-occ*.5,0,1);SH=cv2.GaussianBlur(SH,(0,0),.7)
    AO=np.zeros_like(H)
    for sg,wt in((.05,.28),(.14,.5),(.45,.75),(1.3,.8),(3.5,.55)):
        if sg/px>.6:AO+=np.clip((cv2.GaussianBlur(H,(0,0),sg/px)-H)/sg,-.35,1)*wt
    AO=np.clip(np.exp(-np.maximum(AO,-.25)*1.9)*.72,.05,1)
    f=[1,95,cv2.IMWRITE_JPEG_SAMPLING_FACTOR,cv2.IMWRITE_JPEG_SAMPLING_FACTOR_444];b=lambda v:np.clip(v*255,0,255).astype('u1')
    cv2.imwrite(O+f'n{i}_a.jpg',cv2.merge([b(SH),b(nz*.5+.5),b(nx*.5+.5)])[::-1],f) # canales R=nx G=nz B=sombra
    cv2.imwrite(O+f'n{i}_b.jpg',cv2.merge([b(np.clip(FRE,0,1)),b(cv2.GaussianBlur(W.astype(F),(0,0),.9)),b(AO)])[::-1],f) # R=hueco G=agua B=tierra removida
    print(i,'sombras',round(time.time()-T0,1),flush=True);return H,px,x0,z0,N
from multiprocessing import get_context
with get_context('fork').Pool(3) as p:RES=p.map(hazlo,range(3),chunksize=1)
def samp(l,x,z):
    H,px,x0,z0,N=RES[l];return cv2.remap(H,((x-x0)/px-.5).astype(F),((z-z0)/px-.5).astype(F),cv2.INTER_LINEAR,borderMode=cv2.BORDER_REPLICATE)
def alt(x,z):
    def w(l,m):
        H,px,x0,z0,N=RES[l];S=px*N;return np.clip(np.minimum.reduce([x-x0,x0+S-x,z-z0,z0+S-z])/m,0,1)
    a,b=w(0,4),w(1,14);return samp(0,x,z)*a+(samp(1,x,z)*b+samp(2,x,z)*(1-b))*(1-a)
NA,NR=1100,860;an=np.radians(-45)+np.radians(np.linspace(-56,56,NA));ra=.8*(1100/.8)**np.linspace(0,1,NR);CX,CZ=-12.0,15.0
x=(CX+ra[:,None]*np.cos(an)).astype(F);z=(CZ+ra[:,None]*np.sin(an)).astype(F);y=alt(x,z)
np.stack([x,y,z],-1).astype(F).tofile(O+'malla.bin')
g=(-16+(np.arange(1024)+.5)*90/1024).astype(F);gz=(-74+(np.arange(1024)+.5)*90/1024).astype(F);gx,gz=np.meshgrid(g,gz);alt(gx,gz).astype(F).tofile(O+'alt.bin')
# hoja de control: vista desde arriba con luz
H=RES[0][0];a=cv2.imread(O+'n0_a.jpg')[::-1];b=cv2.imread(O+'n0_b.jpg')[::-1];v=(a[...,0]/255.*.7+.3)*(b[...,2]/255.)*255;v=np.dstack([v+b[...,1]*.5,v,v]);cv2.imwrite('out/campo_arriba.jpg',cv2.resize(np.clip(v,0,255).astype('u1'),(1200,1200),interpolation=cv2.INTER_AREA));print('listo',round(time.time()-T0,1))
