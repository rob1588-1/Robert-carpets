# Shorts verticales sacados del largo del cerco, con la voz ya grabada: python3 scenes3d/shorts_cerco.py plan | mezcla A|B|C
import json,sys,wave,subprocess,numpy as np
sys.path.insert(0,'sync');from cerco_lineas import T
S={'A':('3',[(0,10.55),(14.35,34.0),(39.55,54.6),(60.15,72.75)],1.2,('¿Y SI CHINA','GOLPEA PRIMERO?'),('¿GANÓ CHINA? LA RESPUESTA,','EN EL VIDEO COMPLETO ▶')),
   'D':('3',[(0,10.55),(14.35,20.42),(54.65,57.42),(60.15,72.75)],1.2,('¿Y SI CHINA','GOLPEA PRIMERO?'),('¿GANÓ CHINA? LA RESPUESTA,','EN EL VIDEO COMPLETO ▶')),
   'B':('5',[(10.25,14.3),(2.05,10.25),(14.35,40.75),(79.25,88.3)],1.4,('SIMULACRO DE GUERRA','LA VEZ QUE CHINA GANÓ'),('LAS 5 MANERAS,','EN EL VIDEO COMPLETO ▶')),
   'C':('2',[(10.85,38.75),(64.75,79.6)],1.2,('TAIWÁN RODEADA','¿CUÁNTO AGUANTA?'),('¿QUÉ HARÍA PEKÍN?','EN EL VIDEO COMPLETO ▶'))}
J=json.load(open('out/plan_es.json'));P=J['plan'];SR=48000
def plan(n):
    k,L,tail,_,_=S[n];o=J['partes'][k];R=[]
    for q,(a,b) in enumerate(L):
        N=round((b-a)*30);F=[int((o+a)*30+.5)+i for i in range(N)]
        if q==len(L)-1:
            m=int(tail*30)
            if n in 'AD':# la última toma se acaba con la frase: se frena un poco para llenar el final sin congelarse
                e=N-90;F=F[:e]+[F[e]+x*(F[-1]+4-F[e])/(90+m-1) for x in range(90+m)]
            else:F+=[F[-1]+1+i for i in range(m)]
        for f in F:
            i=int(f);u=f-i;p=P[i];t=p[2]
            if u and i+1<len(P) and P[i+1][1]==p[1] and abs(P[i+1][2]-t)<.2:t+=u*(P[i+1][2]-t)
            R.append([len(R),p[1].replace('cerco_','vert_'),t,p[3],p[4]])
    if n in 'AD':# el frenado del final se reparte: sin tirón de cámara
        i=next(j for j,p in enumerate(R) if p[1]=='vert_p3b.html' and p[2]>=28.1);v=np.array([p[2] for p in R[i:]]);g=np.exp(-.5*(np.arange(-60,61)/22)**2);g/=g.sum()
        e=np.r_[2*v[0]-v[60:0:-1],v,2*v[-1]-v[-2:-62:-1]];v=np.maximum(np.convolve(e,g,'valid'),28.1)
        for p,x in zip(R[i:],v):p[2]=min(float(x),34.39)
    for p in R:p[2]=round(p[2],4)
    return R
def mezcla(n):
    k,L,tail,_,_=S[n];R=plan(n);N=int(len(R)/30*SR);w=wave.open(f'voces/cerco/t{k}.wav');V=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2)/32768
    v=np.zeros((N,2));c=0
    for q,(a,b) in enumerate(L):
        b2=b;b=b+(.14 if n in 'AD' and q==len(L)-1 else 0);x=V[int(a*SR):int(b*SR)].copy();h=int(.012*SR);x[:h]*=np.linspace(0,1,h)[:,None];x[-h:]*=np.linspace(1,0,h)[:,None];i=int(round(c*30)/30*SR);v[i:i+len(x)]+=x[:N-i];c+=round((b2-a)*30)/30
    s=np.frombuffer(subprocess.run(['ffmpeg','-v','error','-i','assets/sfx_linea.wav','-ar',str(SR),'-ac','2','-f','s16le','-'],capture_output=True,check=True).stdout,'<i2').reshape(-1,2)/32768
    x=np.zeros((N,2))
    for a,b in T.get(k,[]):
        f=[p[0] for p in R if a<=p[4]<=b]
        if len(f)<6:continue
        i,j=int(f[0]/30*SR),int(f[-1]/30*SR);r=np.tile(s,((j-i)//len(s)+1,1))[:j-i].copy();h=int(.03*SR);r[:h]*=np.linspace(0,1,h)[:,None];r[-h:]*=np.linspace(1,0,h)[:,None];x[i:j]=r;print('línea',round(i/SR,1),round(j/SR,1))
    m=np.clip(v*.89/np.abs(v).max()+x*.04,-1,1);o=wave.open(f'out/SHORT_{n}.wav','wb');o.setnchannels(2);o.setsampwidth(2);o.setframerate(SR);o.writeframes((m*32767).astype('<i2').tobytes());o.close();return len(R)/30
if __name__=='__main__':
    if sys.argv[1]=='plan':
        for n in S:
            R=plan(n);json.dump({'plan':R},open(f'out/plan_short{n}.json','w'));print(n,len(R),round(len(R)/30,1),'s',sorted({r[1] for r in R}))
    elif sys.argv[1]=='textos':json.dump({n:[S[n][3],S[n][4]] for n in S},open('out/short_textos.json','w'))
    else:print(sys.argv[2],mezcla(sys.argv[2]))
