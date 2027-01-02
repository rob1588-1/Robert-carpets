# plan de cuadros del video de Corea del Norte (sync/corea.py): python3 scenes3d/corea_plan.py voces/coreadin out/plan_COREA.json [segundos finales]
import json,re,sys,wave,unicodedata
sys.path[:0]=['sync','scenes3d'];from corea import A
src=open('scenes3d/cerco_plan.py').read();exec(src[src.index('def curva'):src.index('plan=[];')])
D,OUT=sys.argv[1:3];COLA=float(sys.argv[3]) if len(sys.argv)>3 else 5
n=lambda s:re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFKD',s.lower()).encode('ascii','ignore').decode())
TL={};t0=0;V={};FIN=0
for k in 'e1234678':
    W=json.load(open(f'{D}/t{k}.json'));V[k]=[(n(w),a) for w,a,b in W];o=wave.open(f'{D}/t{k}.wav');TL[k]=t0;t0+=o.getnframes()/o.getframerate()
FIN=t0+COLA;p={k:0 for k in V};S=[]
for pg,sh,k,ev in A:
    E=[]
    for j,a in enumerate(ev):
        if a[1]==0:v=0;i=0
        else:
            w=[x[0] for x in V[k]]
            i=next((i for al in a[1].split('|') for q in [[n(x) for x in al.split()]] for i in range(p[k],len(w)) if w[i:i+len(q)]==q),None);assert i is not None,(pg,sh,a)
            p[k]=i;v=max(0,V[k][i][1]-(.06 if j==0 else .10)+(a[2] if len(a)>2 else 0))
        E.append((TL[k]+v,a[0]))
    S.append([pg,sh,E])
plan=[];mal=0
for j,(pg,sh,E) in enumerate(S):
    C=eval(re.search(r'//CUTS=(\[.*?\])',open(f'scenes3d/cerco_{pg}_shots.js').read()).group(1));L=(C[sh+1]-C[sh]-1/30) if sh+1<len(C) else LAST[pg] if (LAST:={'k0':9.2,'k1a':11.4,'k1b':7.4,'k2a':9,'k2b':8.2,'k3a':6.8,'k3b':5.0,'k3c':8.2,'k3d':6.8,'k4a':6.2,'k4b':7.2,'k5a':5.9,'k5b':7.6,'k6':13.5,'k7':9.4}).get(pg) else 0
    ve=S[j+1][2][0][0] if j+1<len(S) else FIN;r=ve-E[-1][0];E=E+[(ve,min(L,E[-1][1]+max(r,min(1.35*r,L-E[-1][1]))))]
    R=[(b[1]-a[1])/max(1e-3,b[0]-a[0]) for a,b in zip(E,E[1:])];print(f'{pg}{sh} {E[0][0]:6.1f} dura {ve-E[0][0]:4.1f} ',' '.join(('!!' if (x<.55 or x>1.75) else '')+f'{x:.2f}' for x in R))
    F=curva(E)
    for f in range(round(E[0][0]*30),round(ve*30)):
        s=F(min(max(f/30,E[0][0]),ve));plan.append([f,f'cerco_{pg}.html',round(min(C[sh]+s+.001,C[sh]+L),4),pg+str(sh),round(s,3)])
assert [x[0] for x in plan]==list(range(len(plan))),'huecos'
json.dump({'plan':plan,'partes':TL,'dur':FIN},open(OUT,'w'));print(len(plan),'cuadros',round(FIN,1),'s')
