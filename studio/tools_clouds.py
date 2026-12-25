# genera nubes cumulo iluminadas (RGBA) para billboards 3D: assets/cl3d/cN.png y cNb.png (desenfocada)
# cada nube = cientos de esferas sombreadas (luz arriba-izquierda), pintadas de atras hacia delante, + ruido fino
import numpy as np
from PIL import Image, ImageFilter
S=512
def noise(seed,oct=(8,16,32,64,128,256)):
    r=np.random.default_rng(seed);acc=np.zeros((S,S));a=1;tot=0
    for n in oct:
        g=Image.fromarray((r.random((n,n))*255).astype(np.uint8)).resize((S,S),Image.BICUBIC)
        acc+=np.asarray(g,float)/255*a;tot+=a;a*=.6
    return acc/tot
Ld=np.array([-.45,.75,.48]);Ld/=np.linalg.norm(Ld)
yy,xx=np.mgrid[0:S,0:S].astype(float)
for k in range(10):
    r=np.random.default_rng(300+k)
    rgb=np.zeros((S,S,3));A=np.zeros((S,S))
    sph=[]
    w=.30+.12*r.random();h=.16+.10*r.random();base=.70
    for i in range(420):
        # punto dentro de un semielipsoide (base plana)
        while True:
            u=r.uniform(-1,1);v=r.uniform(0,1);z=r.uniform(-1,1)
            if u*u+v*v+z*z<1:break
        # bultos extra arriba
        cx=.5+u*w;cy=base-v*h*(1.25+.35*np.sin(u*5+k));cz=z
        rad=(.035+.07*r.random()**2)*(1.25-.6*np.sqrt(u*u+v*v+z*z))
        sph.append((cz,cx,cy,rad,v))
    sph.sort()
    for cz,cx,cy,rad,v in sph:
        X,Y,R=cx*S,cy*S,rad*S
        if Y+R>base*S+2: Y=base*S+2-R*.2
        x0,x1=int(max(0,X-R-2)),int(min(S,X+R+2));y0,y1=int(max(0,Y-R-2)),int(min(S,Y+R+2))
        if x1<=x0 or y1<=y0:continue
        dx=(xx[y0:y1,x0:x1]-X)/R;dy=-(yy[y0:y1,x0:x1]-Y)/R;d2=dx*dx+dy*dy;m=d2<1
        dz=np.sqrt(np.clip(1-d2,0,1))
        lam=np.clip(dx*Ld[0]+dy*Ld[1]+dz*Ld[2],0,1)
        hgt=np.clip(((base*S)-yy[y0:y1,x0:x1])/(h*S*2.2),0,1)
        occ=.35+.65*hgt*(.75+.25*(cz+1)/2)
        L=np.clip(-.05+1.7*lam**1.2*occ+.1*hgt,0,1.0)
        col=np.stack([52+196*L,58+192*L,70+182*L],-1)
        al=np.clip((1-d2)*1.3,0,1)**1.5*m*.85
        rgb[y0:y1,x0:x1]=rgb[y0:y1,x0:x1]*(1-al[...,None])+col*al[...,None]
        A[y0:y1,x0:x1]=A[y0:y1,x0:x1]*(1-al)+al
    n=noise(k*11+5)
    rgb*=(.86+.28*n)[...,None]
    edge=np.clip((A-(1-n)*.55)*2.2,0,1)
    a=np.clip(A*edge*1.25,0,1)
    im=np.dstack([np.clip(rgb,0,255),a*255]).astype(np.uint8)
    I=Image.fromarray(im,'RGBA').filter(ImageFilter.GaussianBlur(2.2))
    n3=noise(k*13+9,(16,32,64,128));Ia=np.asarray(I,float);Ia[...,:3]*=(.9+.2*n3)[...,None];Ia[...,3]*=np.clip(.8+.5*n3,0,1);I=Image.fromarray(np.clip(Ia,0,255).astype(np.uint8),'RGBA');I.save(f'assets/cl3d/c{k}.png')
    I.filter(ImageFilter.GaussianBlur(6)).save(f'assets/cl3d/c{k}b.png')
print('ok')
