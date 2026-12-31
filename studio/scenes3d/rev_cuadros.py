# revisa una carpeta de cuadros: negros, congelados, saltos raros de 1 cuadro, y hoja (1 por segundo o paso dado)
import sys,os,numpy as np
from concurrent.futures import ThreadPoolExecutor as T
from PIL import Image
d,o,step=sys.argv[1],sys.argv[2],int(sys.argv[3]) if len(sys.argv)>3 else 30
F=sorted(f for f in os.listdir(d) if f.endswith('.jpg'))
def g(f):
    im=Image.open(d+'/'+f);im.draft('L',(240,135));return np.asarray(im.convert('L'),np.int16)
with T(3) as p:A=list(p.map(g,F))
n=len(A);m=[a.mean() for a in A];D=[np.abs(A[i]-A[i-1]).mean() for i in range(1,n)]
print(n,'cuadros; negros',[i for i in range(n) if m[i]<6][:20]);c=0
for i,x in enumerate(D+[9]):
    if x<.03:c+=1
    else:
        if c>=18:print('congelado',(i-c)/30,'a',i/30)
        c=0
print('cortes',[round((i+1)/30,2) for i,x in enumerate(D) if x>14]);print('parpadeo',[round((i+1)/30,2) for i in range(1,n-2) if np.abs(A[i+1]-A[i]).mean()>9 and np.abs(A[i+1]-A[i-1]).mean()<3 ])
ix=list(range(step//2,n,step));W=8;R=-(-len(ix)//W);s=Image.new('RGB',(W*240,R*135))
for k,i in enumerate(ix):
    im=Image.open(d+'/'+F[i]);im.draft('RGB',(480,270));s.paste(im.resize((240,135)),(k%W*240,k//W*135))
s.save(o,quality=86)
