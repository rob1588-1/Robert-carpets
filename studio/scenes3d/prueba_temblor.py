# prueba rápida ANTES de dibujar todo: 2 momentos × 3 cuadros seguidos por toma.  python3 scenes3d/prueba_temblor.py out/plan.json sel.json | después: … ver carpeta hoja.jpg
import json,sys,numpy as np
P=json.load(open(sys.argv[1]))['plan'];S={}
for x in P:
    k=x[3];S.setdefault((k,sum(1 for a,b in zip(P[:x[0]],P[1:x[0]+1]) if a[3]!=b[3])),[]).append(x)
Q=[(k,F[int(len(F)*u)][0]) for k,F in S.items() for u in (.35,.75)]
if sys.argv[2]!='ver':json.dump({'plan':[P[i+d] for _,i in Q for d in (-1,0,1)]},open(sys.argv[2],'w'));print(len(Q)*3,'cuadros');sys.exit()
from PIL import Image
L=lambda i:np.asarray(Image.open(f'{sys.argv[3]}/{i:05d}.jpg').convert('RGB').resize((540,960),Image.BILINEAR)).astype('f4')
I=Image.new('RGB',(200*16,710*((len(Q)+15)//16)))
for n,(k,i) in enumerate(Q):
    a,b,c=L(i-1),L(i),L(i+1);d=np.abs(a-2*b+c).mean(2);d[:230]=0;print(k[0],i,'temblor',round(float(d[230:].mean()),2),'movimiento',round(float(np.abs(c-b).mean()),2))
    x,y=n%16*200,n//16*710;I.paste(Image.fromarray(b.astype('u1')).resize((198,352)),(x,y));I.paste(Image.fromarray(np.clip(d*4,0,255).astype('u1')).resize((198,352)),(x,y+354))
I.save(sys.argv[4],quality=88)
