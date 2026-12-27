# uso: python3 sfx_linea.py sync/kb.json p1,p2,p3 salida.wav
# Sonido de línea elegido por el usuario (dic-2026): ráfaga digital (assets/sfx_linea.wav) repetida SIN pausas
# solo mientras se dibujan rutas/líneas (ventanas 'trace' en tiempo de voz).
import json,sys,wave,numpy as np
cfg=json.load(open(sys.argv[1]));parts=sys.argv[2].split(',');out=sys.argv[3]
w=wave.open('assets/sfx_linea.wav');SR=w.getframerate();b=np.frombuffer(w.readframes(w.getnframes()),'<i2').reshape(-1,2)/32768;n=len(b)
tot=sum(cfg[p]['dur'] for p in parts);buf=np.zeros((int(tot*SR)+SR,2));off=0
for p in parts:
    m=np.array(cfg[p]['map']);vo,vi=m[:,0],m[:,1]
    for a,c in cfg[p]['trace']:
        ta,tb=np.interp(a,vi,vo),np.interp(c,vi,vo);i=int((off+ta)*SR);j=int((off+tb)*SR)
        while i<j:k=min(n,j-i);seg=b[:k].copy();f=min(k,int(.004*SR));seg[-f:]*=np.linspace(1,0,f)[:,None];buf[i:i+k]+=seg;i+=n
    off+=cfg[p]['dur']
buf=np.clip(buf,-1,1);o=wave.open(out,'wb');o.setnchannels(2);o.setsampwidth(2);o.setframerate(SR);o.writeframes((buf*32767).astype('<i2').tobytes());o.close();print('ok',tot)
