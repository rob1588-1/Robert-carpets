# plan de cuadros: imagen que sigue a la voz. python3 scenes3d/cerco_plan.py es voces/cerco out/plan_es.json [segundos finales]
import json,re,sys,unicodedata,importlib.util
sys.path.insert(0,'scenes3d');from cerco_seg import G
L,D,OUT=sys.argv[1:4];COLA=float(sys.argv[4]) if len(sys.argv)>4 else 5
sp=importlib.util.spec_from_file_location('a',f'sync/cerco_{L}.py');m=importlib.util.module_from_spec(sp);sp.loader.exec_module(m);A=m.A
n=lambda s:re.sub(r'[^a-z0-9]','',unicodedata.normalize('NFKD',s.lower()).encode('ascii','ignore').decode())
import wave
def cortes(pg):
    if 'foto' in pg:return [c/30 for c in (0,66,162,411,570,720,978)]
    return eval(re.search(r'//CUTS=(\[.*?\])',open(f'scenes3d/{pg[:-5]}_shots.js').read()).group(1))
def curva(E):
    # interpolación monótona (velocidad continua: la cámara no da tirones entre anclas)
    E=[e for i,e in enumerate(E) if i==0 or e[0]>E[i-1][0]+1e-3];N=len(E);h=[E[i+1][0]-E[i][0] for i in range(N-1)];d=[(E[i+1][1]-E[i][1])/h[i] for i in range(N-1)]
    if N==2:return lambda v:E[0][1]+(v-E[0][0])*d[0]
    M=[0]*N
    for i in range(1,N-1):
        a,b=2*h[i]+h[i-1],h[i]+2*h[i-1];M[i]=(a+b)/(a/d[i-1]+b/d[i]) if d[i-1]>0 and d[i]>0 else 0
    e=lambda h0,h1,d0,d1:max(0,min(3*d0,((2*h0+h1)*d0-h0*d1)/(h0+h1)))
    M[0]=e(h[0],h[1],d[0],d[1]);M[-1]=e(h[-1],h[-2],d[-1],d[-2])
    def f(v):
        i=next((i for i in range(N-1) if v<=E[i+1][0]),N-2);t=(v-E[i][0])/h[i]
        return (2*t**3-3*t*t+1)*E[i][1]+(t**3-2*t*t+t)*h[i]*M[i]+(3*t*t-2*t**3)*E[i+1][1]+(t**3-t*t)*h[i]*M[i+1]
    return f
plan=[];of=0;t0=0.;TL={}
for k in 'e12345':
    W=json.load(open(f'{D}/t{k}.json'));w=[n(x[0]) for x in W];o=wave.open(f'{D}/t{k}.wav');dur=o.getnframes()/o.getframerate()
    base=min(g[3] for g in G if g[4]==k);segs=[g for g in G if g[4]==k];fin=max(g[3]+(g[2]-g[1])/30 for g in segs)-base
    p=0;ev=[]
    for a in A[k]:
        c=a[0]=='C';src=a[1] if c else a[0];ph=a[2] if c else a[1];d=(a[3] if len(a)>3 else 0) if c else (a[2] if len(a)>2 else 0)
        if ph==0:v=0
        else:
            q=[n(x) for x in ph.split()]
            i=next((i for i in range(p,len(w)) if w[i:i+len(q)]==q),None)
            assert i is not None,(k,ph);p=i if not c else i;v=W[i][1]-(.06 if c else .12)+d
        ev.append((c,src,max(0,v)))
    D1=dur+(COLA if k=='5' else 0);cs=[i for i,e in enumerate(ev) if e[0]]+[len(ev)];TL[k]=t0
    for j,(i0,i1) in enumerate(zip(cs,cs[1:])):
        E=[(e[2],e[1]) for e in ev[i0:i1]];vend=ev[i1][2] if i1<len(ev) else D1
        sg=[g for g in segs if g[3]-base<=E[0][1]+.02][-1];lim=min(ev[i1][1] if i1<len(ev) else fin,sg[3]-base+(sg[2]-sg[1])/30)-1/30
        if i1<len(ev):lim=max(lim,E[-1][1]) if lim>=E[-1][1] else lim
        av,as_=E[-1];r=vend-av;E.append((vend,min(lim,as_+r)))
        txt=[]
        for (v0,s0),(v1,s1) in zip(E,E[1:]):
            x=(s1-s0)/max(v1-v0,.001);txt.append(('!!' if (x<.55 or x>1.7) and v1-v0>.25 else '')+f'{x:.2f}')
            assert s1>=s0-1e-6 and v1>=v0,(k,E)
        print(k,f'{t0+E[0][0]:7.2f} dura {vend-E[0][0]:5.1f}',sg[0][6:-5],' '.join(txt))
        f0=round((t0+E[0][0])*30);f1=round((t0+vend)*30)
        F=curva(E);PC=cortes(sg[0]);q=lambda x:sg[1]/30+x-(sg[3]-base);ini=q(E[0][1]);c0=[c for c in PC if abs(c-ini)<.12];ini=c0[0] if c0 else ini;nx=min([c for c in PC if c>ini+.12]+[1e9])
        for f in range(f0,f1):
            v=min(max(f/30-t0,E[0][0]),vend);s=F(v);plan.append([f,sg[0],round(min(max(q(s),ini)+.001,nx-.02),4),k,round(s,3)])
    t0+=D1
assert [p[0] for p in plan]==list(range(len(plan))),'huecos';json.dump({'plan':plan,'partes':TL,'dur':t0},open(OUT,'w'));print(len(plan),'cuadros',round(t0,1),'s',TL)
