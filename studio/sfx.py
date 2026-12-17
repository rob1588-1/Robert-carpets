# uso: python3 sfx.py sync/cuba.json c1,c2,c3 salida.wav
# "pasitos" suaves solo mientras se dibujan lineas/bordes (ventanas en tiempo visual -> tiempo de voz)
import json,sys,wave,numpy as np
SR=44100;cfg=json.load(open(sys.argv[1]));parts=sys.argv[2].split(',');out=sys.argv[3]
tot=sum(cfg[p]['dur'] for p in parts);buf=np.zeros(int(tot*SR)+SR)
R=np.random.default_rng(3)
def tick(g):
    n=int(.03*SR);t=np.arange(n)/SR;x=R.normal(0,1,n)*np.exp(-t*160)
    x=np.convolve(x,np.ones(9)/9,'same')            # suaviza (paso bajo)
    x+=.6*np.sin(2*np.pi*(900+R.uniform(-80,80))*t)*np.exp(-t*120)
    return g*x/np.abs(x).max()
off=0
for p in parts:
    m=np.array(cfg[p]['map']);vo,vi=m[:,0],m[:,1]
    for a,b in cfg[p]['trace']:
        ta,tb=np.interp(a,vi,vo),np.interp(b,vi,vo);t=ta
        while t<tb:
            k=tick(R.uniform(.7,1));i=int((off+t)*SR);buf[i:i+len(k)]+=k;t+=1/13
    off+=cfg[p]['dur']
buf=np.clip(buf*.9,-1,1);w=wave.open(out,'wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((buf*32767).astype('<i2').tobytes());w.close();print('ok',tot)
