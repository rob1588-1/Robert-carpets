# Música de tensión sintetizada (propia, sin derechos) para algunas escenas del video largo CRINK.
# uso: python3 scenes/crink/musica.py ENTRADA.mp4 SALIDA.mp4
# Secciones [inicio, fin] en segundos del video completo; la música baja sola cuando habla la voz.
import numpy as np, subprocess, sys, wave
SR=48000
SECS=[(0,50.9),(100.7,174.8),(230.5,270.7),(362,395.8)]
rng=np.random.default_rng(7)

def env(n,a,r):
    e=np.ones(n);a=int(a*SR);r=int(r*SR)
    e[:a]=np.linspace(0,1,a)**2;e[n-r:]=np.linspace(1,0,r)**2;return e

def piece(d,seed):
    n=int(d*SR);t=np.arange(n)/SR;r=np.random.default_rng(seed)
    L=np.zeros(n);R=np.zeros(n)
    # 1) dron grave (Re + La) con armónicos suaves que respiran
    for f,g in [(73.42,1.0),(110.0,.55),(146.83,.45)]:
        lfo=.6+.4*np.sin(2*np.pi*t/9+r.uniform(0,6))
        for h in range(1,7):
            ph=r.uniform(0,6)
            s=g*lfo*np.sin(2*np.pi*f*h*t*(1+.0007*h)+ph)/h**1.6
            L+=s;R+=np.roll(s,int(.004*SR*h))
    # 2) latido grave tipo tambor (72 lpm, doble golpe)
    beat=60/72;kick=np.zeros(n);kl=int(.5*SR);kt=np.arange(kl)/SR
    k=np.sin(2*np.pi*(62*kt+60*(1-np.exp(-kt*25))/25))*np.exp(-kt*7)+.5*np.sin(2*np.pi*124*kt)*np.exp(-kt*14)+.15*rng.standard_normal(kl)*np.exp(-kt*60)
    for b in np.arange(1.0,d-1,beat):
        for off,gg in [(0,1),(.22,.6)]:
            i=int((b+off)*SR)
            if i+kl<n:kick[i:i+kl]+=gg*k
    kick*=np.clip(t/6,0,1)  # el latido entra poco a poco
    L+=1.1*kick;R+=1.1*kick
    # 3) cuerdas agudas en trémolo (segunda menor: Re–Mi bemol), crecen y bajan
    sw=.5-.5*np.cos(2*np.pi*t/max(12,d/2))
    trem=.6+.4*np.sin(2*np.pi*7*t)
    for f,p in [(293.66,-.6),(311.13,.6),(587.33,0)]:
        s=sum(np.sin(2*np.pi*f*h*t*(1+.002*np.sin(2*np.pi*.3*t+h)))/h**2 for h in range(1,5))
        s*=.09*sw*trem
        L+=s*(1-p)/2*2;R+=s*(1+p)/2*2
    # 4) viento oscuro (ruido filtrado) que sube y baja
    w=r.standard_normal(n);W=np.fft.rfft(w);fr=np.fft.rfftfreq(n,1/SR)
    W*=np.exp(-((fr-180)/140)**2);w=np.fft.irfft(W,n);w/=np.abs(w).max()+1e-9
    w*=.25*(.5-.5*np.cos(2*np.pi*t/14))
    L+=w;R+=np.roll(w,240)
    # 5) golpe de entrada
    hl=int(2.5*SR);ht=np.arange(hl)/SR
    hit=np.sin(2*np.pi*(38*ht+30*(1-np.exp(-ht*8))/8))*np.exp(-ht*1.6)*1.4
    L[:hl]+=hit;R[:hl]+=hit
    # reverberación sencilla
    il=int(1.8*SR);ir=r.standard_normal(il)*np.exp(-np.arange(il)/SR*3.2);ir/=np.sqrt((ir**2).sum())
    m=len(L)+il;F=np.fft.rfft(ir,m)
    L=L+.35*np.fft.irfft(np.fft.rfft(L,m)*F,m)[:n];R=R+.35*np.fft.irfft(np.fft.rfft(R,m)*F,m)[:n]
    e=env(n,2.5,3.5);return L*e,R*e

src,dst=sys.argv[1],sys.argv[2]
D=float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',src]))
N=int(D*SR)+1;ML=np.zeros(N);MR=np.zeros(N)
for k,(a,b) in enumerate(SECS):
    b=min(b,D);l,r=piece(b-a,k+3);i=int(a*SR);ML[i:i+len(l)]+=l;MR[i:i+len(r)]+=r
pk=max(np.abs(ML).max(),np.abs(MR).max());ML/=pk;MR/=pk
x=(np.stack([ML,MR],1)*.9*32767).astype(np.int16)
tmp=dst.rsplit('.',1)[0]+'_musica.wav'
with wave.open(tmp,'wb') as f:f.setnchannels(2);f.setsampwidth(2);f.setframerate(SR);f.writeframes(x.tobytes())
# mezcla: la música baja (sidechain) cuando habla la voz
fc=('[0:a]asplit=2[v][sc];[1:a]volume=0.32[m];[m][sc]sidechaincompress=threshold=0.03:ratio=4:attack=40:release=500[md];'
    '[v][md]amix=inputs=2:normalize=0:duration=first,alimiter=limit=0.95[a]')
subprocess.run(['ffmpeg','-v','error','-y','-i',src,'-i',tmp,'-filter_complex',fc,'-map','0:v','-map','[a]','-c:v','copy','-c:a','aac','-b:a','192k','-ar','48000','-ac','2','-movflags','+faststart',dst],check=True)
print('FIN',dst)
