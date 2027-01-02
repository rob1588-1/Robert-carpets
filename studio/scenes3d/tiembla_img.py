# (sirve para vertical y horizontal) enseña DÓNDE tiembla cada toma: python3 scenes3d/tiembla_img.py carpeta hoja.jpg corte0,corte1,…,fin   (|a-2b+c|x4, máximo de varios cuadros)
import sys,glob,numpy as np
from PIL import Image
from concurrent.futures import ThreadPoolExecutor
F,O,C=sys.argv[1:4];C=list(map(int,C.split(',')));L=lambda i:np.asarray(Image.open(f'{F}/{i:05d}.jpg').convert('RGB').resize(SZ,Image.BILINEAR)).astype('f4')
_w,_h=Image.open(sorted(glob.glob(F+'/*.jpg'))[0]).size;SZ=(540,960) if _h>_w else (960,540);TP=230 if _h>_w else 0;CW,CH=(270,480) if _h>_w else (384,216)
def g(a,b):
    n=b-a;R=[];M=np.zeros(SZ[::-1],'f4')
    for q in np.linspace(a+3,b-4,9).astype(int):
        x=[L(i) for i in (q-1,q,q+1)];d=np.abs(x[0]-2*x[1]+x[2]).mean(2);d[:TP]=0;R.append(d[TP:].mean());M+=d
    return R,M/9
with ThreadPoolExecutor(4) as e:Z=list(e.map(lambda p:g(*p),zip(C,C[1:])))
w=[]
for k,(R,M) in enumerate(Z):
    print(k,C[k],'media',round(float(np.mean(R)),2),'por momento',[round(float(x),1) for x in R]);w+=[Image.fromarray(np.clip(M*4,0,255).astype('u1')).resize((CW,CH))]
I=Image.new('L',(CW*7,CH*((len(w)+6)//7)))
for i,x in enumerate(w):I.paste(x,(i%7*CW,i//7*CH))
I.save(O)
