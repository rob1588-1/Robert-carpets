# hoja de prueba del humo: python3 scenes3d/humo_ver.py hoja.jpg cuadro1 cuadro2…
import sys,numpy as np
from PIL import Image
R=[]
for k in ('columna','estallido'):
    O=np.load(f'/tmp/humo_{k}.npy',mmap_mode='r');n=len(O);r=[]
    for i in np.linspace(3,n-1,7).astype(int):
        L,A,F,a=[np.array(O[i,c]) for c in range(4)];a=np.clip(a,0,1)[...,None];L=np.clip(L,0,1.1)[...,None];A=np.clip(A,0,1.1)[...,None];F=np.clip(F,0,5)[...,None]
        c=np.array([.34,.31,.29])*(L*1.5*np.array([1,.93,.82])+A*.55*np.array([.75,.85,1.]))+F*np.array([1.5,.50,.11])
        c=1-np.exp(-c*1.5);bg=np.array([.50,.60,.70]);r.append(((c*a+bg*(1-a))**(1/1.6)*255).clip(0,255).astype('u1'))
    h=max(x.shape[0] for x in r);R.append(np.hstack(r))
Image.fromarray(np.vstack(R)).save(sys.argv[1],quality=90)
