# uso: python3 scenes3d/tiembla.py carpeta corte1,corte2,… (segundos) : segunda diferencia |a-2b+c| por toma (media y máximo) para encontrar temblores
import sys,glob
import numpy as np
from PIL import Image
from concurrent.futures import ThreadPoolExecutor as T
F=sorted(glob.glob(sys.argv[1]+'/*.jpg'));C=[round(float(x)*30) for x in sys.argv[2].split(',')]+[len(F)]
def r(f):
    im=Image.open(f);im.draft('L',(960,540));return np.asarray(im.convert('L').resize((640,360)),np.float32)
with T(2) as e:A=list(e.map(r,F))
for a,b in zip(C,C[1:]):
    d=[float(np.abs(A[i-1]-2*A[i]+A[i+1]).mean()) for i in range(a+1,b-1)]
    if d:m=int(np.argmax(d));print(f'{a/30:5.1f}-{b/30:5.1f}s media {np.mean(d):.2f} max {max(d):.2f} en {(a+1+m)/30:.2f}s')
