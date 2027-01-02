# temblor + negros + congelados en 4 procesos, y hojas con palabras
import json,sys,numpy as np
from multiprocessing import Pool
from PIL import Image,ImageDraw,ImageFont
J=json.load(open('out/plan_IRQ.json'));P=J['plan'];N=len(P)
def L(i):
    im=Image.open(f'out/fr_IRQ/{i:05d}.jpg');im.draft('L',(270,480));return np.asarray(im.convert('L').resize((270,480),Image.BILINEAR)).astype('f4')
def f(r):
    a,b=r;out=[];x=L(max(a-2,0));y=L(max(a-1,0))
    for i in range(a,b):
        z=L(i);out.append((i,float(np.abs(x-2*y+z)[115:].mean()),float(np.abs(z-y).mean()),float(z.mean())));x,y=y,z
    return out
if __name__=='__main__':
    R=sum(Pool(4).map(f,[(a,min(a+200,N)) for a in range(0,N,200)]),[]);S={}
    for i,d,m,l in R:S.setdefault(P[i][3],[]).append((i,d,m,l))
    print('negros',[i for i,d,m,l in R if l<4][:9])
    for k,v in S.items():
        q=[x for x in v[2:]];print(k,v[0][0],'temblor',round(float(np.median([x[1] for x in q])),2),'máx',max((round(x[1],1),x[0]) for x in q),'quietos',sum(x[2]<.02 for x in q))
    W=[];D='voces/iranq'
    for k,t in J['partes'].items():W+=[(t+x,w) for w,x,y in json.load(open(f'{D}/t{k}.json'))]
    fo=ImageFont.truetype('/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf',13);T=[i*1.5+.4 for i in range(111)]
    for h in range(3):
        I=Image.new('RGB',(13*172,3*335));dr=ImageDraw.Draw(I)
        for n,t in enumerate(T[h*39:h*39+39]):
            x,y=n%13*172,n//13*335;I.paste(Image.open(f'out/fr_IRQ/{min(N-1,round(t*30)):05d}.jpg').resize((170,302)),(x,y));s=' '.join(w for a,w in W if t-.75<=a<t+.75);dr.text((x+2,y+303),s[:24],fill='white',font=fo);dr.text((x+2,y+318),f'{t:.1f} '+s[24:44],fill='#fc0',font=fo)
        I.save(f'out/v{h}.jpg',quality=88)
