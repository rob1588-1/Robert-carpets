# HUMO REAL: simulación 3D de fuego y humo (fluido con calor, empuje hacia arriba, viento y remolinos)
# python3 scenes3d/humo_sim.py columna|estallido [N]  ->  assets/humo/<tipo>_luz.jpg (R luz directa, G luz ambiente, B fuego) y <tipo>_a.jpg (opacidad)
import sys,time,numpy as np,scipy.fft as sf
from scipy.ndimage import gaussian_filter as GF
from numba import njit,prange
from PIL import Image
K=sys.argv[1];N=int(sys.argv[2]) if len(sys.argv)>2 else 128
col=K=='columna'
X,Y,Z=(N,N*3//2,N*3//4) if col else (N,N*9//8,N)   # ancho, alto, fondo
S=np.float32;R=np.random.default_rng(5);DT=S(1.)
@njit(parallel=True,fastmath=True)
def adv(q,u,v,w,dt,o):
    X,Y,Z=q.shape
    for i in prange(X):
        for j in range(Y):
            for k in range(Z):
                x=min(max(i-dt*u[i,j,k],0.),X-1.001);y=min(max(j-dt*v[i,j,k],0.),Y-1.001);z=min(max(k-dt*w[i,j,k],0.),Z-1.001)
                a=int(x);b=int(y);c=int(z);x-=a;y-=b;z-=c
                o[i,j,k]=((q[a,b,c]*(1-z)+q[a,b,c+1]*z)*(1-y)+(q[a,b+1,c]*(1-z)+q[a,b+1,c+1]*z)*y)*(1-x)+((q[a+1,b,c]*(1-z)+q[a+1,b,c+1]*z)*(1-y)+(q[a+1,b+1,c]*(1-z)+q[a+1,b+1,c+1]*z)*y)*x
@njit(parallel=True,fastmath=True)
def mac(q,q1,q2,u,v,w,dt,o): # corrección de MacCormack con límite: conserva el detalle fino
    X,Y,Z=q.shape
    for i in prange(X):
        for j in range(Y):
            for k in range(Z):
                x=min(max(i-dt*u[i,j,k],0.),X-1.001);y=min(max(j-dt*v[i,j,k],0.),Y-1.001);z=min(max(k-dt*w[i,j,k],0.),Z-1.001)
                a=int(x);b=int(y);c=int(z);lo=1e9;hi=-1e9
                for da in (0,1):
                    for db in (0,1):
                        for dc in (0,1):
                            t=q[a+da,b+db,c+dc];lo=min(lo,t);hi=max(hi,t)
                o[i,j,k]=min(max(q1[i,j,k]+.5*(q[i,j,k]-q2[i,j,k]),lo),hi)
@njit(parallel=True,fastmath=True)
def fuerza(u,v,w,T,D,eps,emp,peso,cu,cv,cw,cm):
    X,Y,Z=u.shape
    for i in prange(1,X-1):
        for j in range(1,Y-1):
            for k in range(1,Z-1):
                a=.5*((w[i,j+1,k]-w[i,j-1,k])-(v[i,j,k+1]-v[i,j,k-1]));b=.5*((u[i,j,k+1]-u[i,j,k-1])-(w[i+1,j,k]-w[i-1,j,k]));c=.5*((v[i+1,j,k]-v[i-1,j,k])-(u[i,j+1,k]-u[i,j-1,k]))
                cu[i,j,k]=a;cv[i,j,k]=b;cw[i,j,k]=c;cm[i,j,k]=(a*a+b*b+c*c)**.5
    for i in prange(2,X-2):
        for j in range(2,Y-2):
            for k in range(2,Z-2):
                x=cm[i+1,j,k]-cm[i-1,j,k];y=cm[i,j+1,k]-cm[i,j-1,k];z=cm[i,j,k+1]-cm[i,j,k-1];n=(x*x+y*y+z*z)**.5+1e-5;x/=n;y/=n;z/=n
                u[i,j,k]+=eps*(y*cw[i,j,k]-z*cv[i,j,k]);v[i,j,k]+=eps*(z*cu[i,j,k]-x*cw[i,j,k])+emp*T[i,j,k]-peso*D[i,j,k];w[i,j,k]+=eps*(x*cv[i,j,k]-y*cu[i,j,k])
kx=np.cos(np.pi*np.arange(X)/X);ky=np.cos(np.pi*np.arange(Y)/Y);kz=np.cos(np.pi*np.arange(Z)/Z)
LAP=(2*(kx[:,None,None]+ky[None,:,None]+kz[None,None,:])-6).astype(S);LAP[0,0,0]=1
def proy(u,v,w): # presión: deja el aire sin comprimirse (caras en rejilla escalonada, exacto)
    d=np.zeros((X,Y,Z),S);d[:-1]+=.5*(u[:-1]+u[1:]);d[1:]-=.5*(u[:-1]+u[1:]);d[:,:-1]+=.5*(v[:,:-1]+v[:,1:]);d[:,1:]-=.5*(v[:,:-1]+v[:,1:]);d[:,:,:-1]+=.5*(w[:,:,:-1]+w[:,:,1:]);d[:,:,1:]-=.5*(w[:,:,:-1]+w[:,:,1:])
    return d
def pres(u,v,w,extra=None):
    d=proy(u,v,w)
    if extra is not None:d-=extra
    p=sf.dctn(d,type=2,workers=4,overwrite_x=True);p/=LAP;p[0,0,0]=0;p=sf.idctn(p,type=2,workers=4,overwrite_x=True).astype(S)
    for q,ax in ((u,0),(v,1),(w,2)):
        g=np.diff(p,axis=ax);s0=[slice(None)]*3;s1=[slice(None)]*3;s0[ax]=slice(0,-1);s1[ax]=slice(1,None);q[tuple(s0)]-=.5*g;q[tuple(s1)]-=.5*g
gx,gy,gz=np.meshgrid(np.arange(X,dtype=S),np.arange(Y,dtype=S),np.arange(Z,dtype=S),indexing='ij')
u,v,w,D,T=[np.zeros((X,Y,Z),S) for _ in range(5)];B=[np.zeros((X,Y,Z),S) for _ in range(5)]
def ruido(s,seed):return (lambda q:(q/q.std()).astype(S))(GF(np.random.default_rng(seed).standard_normal((X,Y,Z)).astype(S),s,mode='wrap'))
k=N/128
if col:
    n1=ruido(4*k,1);tu=[ruido(7*k,20+i) for i in range(3)];VI=(.50*k*np.clip(gy/(Y*.6),0,1)**.8).astype(S);cx,cz=X*.24,Z*.5;PAS,OMIT=392,0;F=128
    borde=np.exp(-(((gx-cx)/(9*k))**2+((gz-cz)/(9*k))**2+((gy-5*k)/(4*k))**2)**1.6).astype(S)
else:
    n1,n2=ruido(6*k,2),ruido(2.6*k,3);tu=[ruido(6*k,30+i) for i in range(3)];VI=np.zeros((X,Y,Z),S);cx,cy,cz=X*.5,Y*.27,Z*.5;r=np.sqrt((gx-cx)**2+(gy-cy)**2+(gz-cz)**2);PAS,F=190,64
    b=np.clip((15*k*(1+.22*n1+.10*n2)-r)/(3*k),0,1).astype(S);D+=b*1.5;T+=b*1.0
# vista: luz desde arriba a la izquierda y algo de frente
def sombra(D,sx,sz,ab): # barre de arriba hacia abajo acumulando humo a lo largo del rayo
    L=np.empty_like(D);a=np.zeros((X,Z),S);ii=np.arange(X)-sx;kk=np.arange(Z)-sz
    from scipy.ndimage import shift
    for j in range(Y-1,-1,-1):
        L[:,j]=np.exp(-ab*(a+.5*D[:,j]));a=shift(a+D[:,j],(sx,sz),order=1,mode='constant',cval=0)
    return L
W_,H_=256,384 if col else 288
fa=lambda n,a,b:np.minimum(1,np.minimum((np.arange(n)+1)/a if a else 9,(n-np.arange(n))/b)).astype(S)**S(.12)
FADE=fa(X,5*k,14*k)[:,None,None]*fa(Y,0,14*k)[None,:,None]*fa(Z,5*k,5*k)[None,None,:]
def foto():
    d=np.maximum(D,0);ab=S(.16*128/N) if col else S(.15*128/N)
    Ls=sombra(d,.75,-.45,ab*.62);La=(sombra(d,0,0,ab*.30)+sombra(d,-.9,0,ab*.30)+sombra(d,0,-1.0,ab*.30)+sombra(d,0,1.0,ab*.30))/4
    fu=np.clip(T-.20,0,None)**1.7*np.clip(d*3,0,1);br=GF(fu,5*k)*2.2+GF(fu,11*k)*2.2
    ta=ab*1.25*d;tr=np.exp(-np.cumsum(ta[:,:,::-1],2)[:,:,::-1]+ta);a=(1-np.exp(-ta))*tr # se mira desde +z
    A=a.sum(2);o=1e-4+A;IM=[(Ls*a).sum(2)/o,(La*a).sum(2)/o,((fu*2.6+br)*a).sum(2)/o]
    res=[]
    for q in IM+[A]:
        q=np.asarray(Image.fromarray(q.T[::-1].astype('f4')).resize((W_,H_),Image.BICUBIC));res.append(q)
    return res
OUT=[];t0=time.time()
toma=set(range(8,392,3)) if col else {round(PAS*(i/(F-1))**1.45)+1 for i in range(F)}
toma=sorted(toma)[:F]
if not col:
    s=set();q=[]
    for i in range(F):
        x=round((PAS-F)*(i/(F-1))**1.7)+i+1;q.append(x)
    toma=q
for n in range(1,max(toma)+1):
    extra=None
    if col:
        ph=n*.11;sx,sz=int(6*np.sin(ph*.7)+n*1.7)%X,int(n*.9)%Z
        f=borde*np.clip(.75+.55*np.roll(n1,(sx,-int(n*1.3)%Y,sz),(0,1,2)),0,2)
        D=np.maximum(D,f*1.25);T=np.maximum(T,f*1.05);u+=f*.05*np.sin(ph*2.3)
        q=int(n*.8);u+=S(.024*k)*np.roll(tu[0],q,1)*np.minimum(D,1);v+=S(.012*k)*np.roll(tu[1],q,1)*np.minimum(D,1);w+=S(.024*k)*np.roll(tu[2],q,1)*np.minimum(D,1) # remolinos del aire
        emp,peso,eps=.17*k,.002,.26
    else:
        if n<9:extra=b*S(1.0*np.exp(-n*.26))*(1+.35*n2)   # el gas caliente se expande
        emp,peso,eps=.11*k,.002,.28;q=int(n*.5);u+=S(.012)*np.roll(tu[0],q,1)*np.minimum(D,1);v+=S(.012)*np.roll(tu[1],q,1)*np.minimum(D,1);w+=S(.012)*np.roll(tu[2],q,1)*np.minimum(D,1)
    fuerza(u,v,w,T,D,S(eps),S(emp),S(peso),*B[:4]);pres(u,v,w,extra)
    m=max(np.abs(u).max(),np.abs(v).max(),np.abs(w).max());sub=1
    for q in ('u','v','w'):
        pass
    ut=u+VI;U=[np.empty_like(u) for _ in range(3)];[adv(a,ut,v,w,DT,o) for a,o in zip((u,v,w),U)]
    for nm in ('D','T'):
        q=globals()[nm];a1,a2,o=B[0],B[1],np.empty_like(q);adv(q,ut,v,w,DT,a1);adv(a1,ut,v,w,-DT,a2);mac(q,a1,a2,ut,v,w,DT,o);globals()[nm]=o
    u,v,w=U;ro=S(.995 if col else (.97 if n<12 else .992));u*=ro;v*=ro;w*=ro
    if col:T*=S(.983);T-=S(.0030);D*=S(.9988)
    else:T*=S(.978);T-=S(.0015);D*=S(.9975)
    np.maximum(T,0,out=T);np.maximum(D,0,out=D)
    for q in (D,T):
        q*=FADE
    if n in toma:OUT.append(foto())
    if n in (5,20,60) or n%80==0:print(n,round(time.time()-t0,1),'s  vel',round(float(m),2),'humo',round(float(D.sum())),flush=True)
np.save(f'/tmp/humo_{K}.npy',np.array(OUT,'f4'))
O=np.array(OUT);print(O.shape,[round(float(O[:,c].max()),2) for c in range(4)])
